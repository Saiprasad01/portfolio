import { useState, useEffect, useCallback, useRef } from 'react';

// ─── Theme Hook ──────────────────────────────────────────────────────────────
export function useTheme() {
  const [theme, setTheme] = useState<'dark' | 'light'>(() => {
    return (localStorage.getItem('theme') as 'dark' | 'light') || 'dark';
  });

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('theme', theme);
  }, [theme]);

  const toggleTheme = useCallback(() => {
    setTheme(t => t === 'dark' ? 'light' : 'dark');
  }, []);

  return { theme, toggleTheme };
}

// ─── Accent Color Hook ───────────────────────────────────────────────────────
export const accentColors = [
  { name: 'Mint', value: '#63e8c7', glow: 'rgba(99,232,199,0.15)' },
  { name: 'Blue', value: '#4f8ef7', glow: 'rgba(79,142,247,0.15)' },
  { name: 'Pink', value: '#f763c7', glow: 'rgba(247,99,199,0.15)' },
  { name: 'Amber', value: '#ffd663', glow: 'rgba(255,214,99,0.15)' },
  { name: 'Purple', value: '#a78bfa', glow: 'rgba(167,139,250,0.15)' },
  { name: 'Orange', value: '#fb923c', glow: 'rgba(251,146,60,0.15)' },
];

export function useAccentColor() {
  const [accentIdx, setAccentIdx] = useState(0);

  const setAccent = useCallback((idx: number) => {
    setAccentIdx(idx);
    const color = accentColors[idx];
    document.documentElement.style.setProperty('--accent', color.value);
    document.documentElement.style.setProperty('--accent-glow', color.glow);
    document.documentElement.style.setProperty('--border-accent', color.value + '4d');
  }, []);

  return { accentIdx, setAccent, colors: accentColors };
}

// ─── Custom Cursor Hook ───────────────────────────────────────────────────────
export function useCursor() {
  const cursorRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const posRef = useRef({ x: 0, y: 0 });
  const rafRef = useRef<number>(0);

  useEffect(() => {
    const isMobile = window.matchMedia('(max-width: 768px)').matches;
    if (isMobile) return;

    let rx = 0, ry = 0;

    const move = (e: MouseEvent) => {
      posRef.current = { x: e.clientX, y: e.clientY };
      if (cursorRef.current) {
        cursorRef.current.style.left = e.clientX + 'px';
        cursorRef.current.style.top = e.clientY + 'px';
      }
    };

    const animate = () => {
      rx += (posRef.current.x - rx) * 0.12;
      ry += (posRef.current.y - ry) * 0.12;
      if (ringRef.current) {
        ringRef.current.style.left = rx + 'px';
        ringRef.current.style.top = ry + 'px';
      }
      rafRef.current = requestAnimationFrame(animate);
    };

    const onEnter = () => {
      if (cursorRef.current) {
        cursorRef.current.style.width = '40px';
        cursorRef.current.style.height = '40px';
        cursorRef.current.style.opacity = '0.5';
      }
    };

    const onLeave = () => {
      if (cursorRef.current) {
        cursorRef.current.style.width = '20px';
        cursorRef.current.style.height = '20px';
        cursorRef.current.style.opacity = '1';
      }
    };

    document.addEventListener('mousemove', move);
    document.querySelectorAll('a, button, [data-cursor]').forEach(el => {
      el.addEventListener('mouseenter', onEnter);
      el.addEventListener('mouseleave', onLeave);
    });

    rafRef.current = requestAnimationFrame(animate);

    return () => {
      document.removeEventListener('mousemove', move);
      cancelAnimationFrame(rafRef.current);
    };
  }, []);

  return { cursorRef, ringRef };
}

// ─── Scroll Reveal Hook ───────────────────────────────────────────────────────
export function useScrollReveal(threshold = 0.1) {
  const [isVisible, setIsVisible] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [threshold]);

  return { ref, isVisible };
}

// ─── Command Palette Hook ─────────────────────────────────────────────────────
export function useCommandPalette() {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        setIsOpen(o => !o);
      }
      if (e.key === 'Escape') setIsOpen(false);
    };
    document.addEventListener('keydown', handler);
    return () => document.removeEventListener('keydown', handler);
  }, []);

  return { isOpen, setIsOpen };
}

// ─── GitHub Stats Hook ────────────────────────────────────────────────────────
export function useGitHubStats(username: string) {
  const [stats, setStats] = useState<{
    repos: number; followers: number; stars: number; loading: boolean;
  }>({ repos: 0, followers: 0, stars: 0, loading: true });

  useEffect(() => {
    // Simulated stats since we don't have real credentials
    const timer = setTimeout(() => {
      setStats({ repos: 24, followers: 87, stars: 142, loading: false });
    }, 1000);
    return () => clearTimeout(timer);
  }, [username]);

  return stats;
}
