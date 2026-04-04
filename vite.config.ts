import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import type { IncomingMessage } from 'node:http'
import type { Connect } from 'vite'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

const configDir = path.dirname(fileURLToPath(import.meta.url))

/** Strip quotes / accidental `Bearer ` on paste. */
function normalizeApiKey(raw: string): string {
  let s = (raw ?? '').trim()
  if (!s) return ''
  if ((s.startsWith('"') && s.endsWith('"')) || (s.startsWith("'") && s.endsWith("'"))) {
    s = s.slice(1, -1).trim()
  }
  if (/^bearer\s+/i.test(s)) s = s.replace(/^bearer\s+/i, '').trim()
  return s
}

function extractGeminiKeyRawFromFile(filePath: string): string | undefined {
  try {
    if (!fs.existsSync(filePath)) return undefined
    let text = fs.readFileSync(filePath, 'utf-8').replace(/^\uFEFF/, '')
    let found: string | undefined
    for (const line of text.split(/\r?\n/)) {
      const t = line.trim()
      if (!t || t.startsWith('#')) continue
      const eq = t.indexOf('=')
      if (eq === -1) continue
      const key = t.slice(0, eq).trim()
      if (key !== 'GEMINI_API_KEY') continue
      found = t.slice(eq + 1).trim()
    }
    return found
  } catch {
    return undefined
  }
}

/** Merge env files; blank `GEMINI_API_KEY=` in a later file does not wipe a non-empty value. */
function readGeminiKeyFromEnvFiles(configDir: string, mode: string): string {
  const files = [
    path.join(configDir, '.env'),
    path.join(configDir, '.env.local'),
    path.join(configDir, `.env.${mode}`),
    path.join(configDir, `.env.${mode}.local`),
  ]
  let candidate = ''
  for (const fp of files) {
    const raw = extractGeminiKeyRawFromFile(fp)
    if (raw === undefined) continue
    const n = normalizeApiKey(raw)
    if (n) candidate = n
  }
  return candidate
}

function resolveGeminiApiKey(mode: string): string {
  const fromShell = normalizeApiKey(process.env.GEMINI_API_KEY ?? '')
  if (fromShell) return fromShell
  return readGeminiKeyFromEnvFiles(configDir, mode)
}

function readRequestBody(req: IncomingMessage): Promise<Buffer> {
  return new Promise((resolve, reject) => {
    const chunks: Buffer[] = []
    req.on('data', (c) => chunks.push(Buffer.isBuffer(c) ? c : Buffer.from(c)))
    req.on('end', () => resolve(Buffer.concat(chunks)))
    req.on('error', reject)
  })
}

function createGeminiProxyMiddleware(missingKeyMessage: string): Connect.NextHandleFunction {
  const matchPrefix = /^\/api\/gemini(?=\/|\?|$)/

  return async (req, res, next) => {
    const urlRaw = req.url ?? ''
    if (req.method === 'OPTIONS' || !matchPrefix.test(urlRaw.split('?')[0] ?? '')) {
      return next()
    }

    const key = normalizeApiKey(process.env.GEMINI_API_KEY ?? '')
    if (!key) {
      res.statusCode = 500
      res.setHeader('Content-Type', 'application/json')
      res.end(JSON.stringify({ error: { message: missingKeyMessage, type: 'configuration_error' } }))
      return
    }

    try {
      const body =
        req.method && !/^(GET|HEAD)$/i.test(req.method) ? await readRequestBody(req) : Buffer.alloc(0)

      const pathAndQuery = urlRaw.replace(/^\/api\/gemini/, '') || '/'
      const targetUrl = `https://generativelanguage.googleapis.com${pathAndQuery}`

      const headers = new Headers()
      headers.set('x-goog-api-key', key)
      const ct = req.headers['content-type']
      if (ct) headers.set('Content-Type', typeof ct === 'string' ? ct : ct[0])

      const upstream = await fetch(targetUrl, {
        method: req.method || 'POST',
        headers,
        body: body.length ? body : undefined,
      })

      const buf = Buffer.from(await upstream.arrayBuffer())
      res.statusCode = upstream.status
      const outCt = upstream.headers.get('content-type')
      if (outCt) res.setHeader('Content-Type', outCt)
      res.end(buf)
    } catch (e) {
      res.statusCode = 502
      res.setHeader('Content-Type', 'application/json')
      res.end(
        JSON.stringify({
          error: { message: e instanceof Error ? e.message : 'Gemini proxy failed' },
        }),
      )
    }
  }
}

function geminiForwardPlugin() {
  return {
    name: 'gemini-forward',
    configureServer({ middlewares }) {
      middlewares.use(
        createGeminiProxyMiddleware(
          'GEMINI_API_KEY is missing. Add GEMINI_API_KEY=... to `.env` next to vite.config.ts (https://aistudio.google.com/apikey). Remove any blank `GEMINI_API_KEY=` in `.env.development`. Restart `npm run dev`.',
        ),
      )
    },
    configurePreviewServer({ middlewares }) {
      middlewares.use(
        createGeminiProxyMiddleware(
          'GEMINI_API_KEY missing. Add `.env` with GEMINI_API_KEY=... next to vite.config.ts, then run `vite preview` from that folder.',
        ),
      )
    },
  }
}

export default defineConfig(({ mode }) => {
  const apiKey = resolveGeminiApiKey(mode)
  if (apiKey) process.env.GEMINI_API_KEY = apiKey

  return {
    envDir: configDir,
    plugins: [
      react(),
      geminiForwardPlugin(),
      {
        name: 'gemini-env-warn',
        configureServer() {
          if (!normalizeApiKey(process.env.GEMINI_API_KEY ?? '')) {
            console.warn(
              '\n[vite] GEMINI_API_KEY is not set. Create `.env` next to vite.config.ts:\n' +
                '  GEMINI_API_KEY=...\n' +
                'https://aistudio.google.com/apikey — restart `npm run dev` after saving.\n',
            )
          }
        },
      },
    ],
  }
})
