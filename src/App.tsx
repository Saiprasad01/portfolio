import { lazy, Suspense } from 'react';
import { useTheme, useCommandPalette } from './hooks';
import Navbar from './components/ui/Navbar';
import CommandPalette from './components/ui/CommandPalette';
import ThemeCustomizer from './components/ui/ThemeCustomizer';
import CustomCursor from './components/ui/CustomCursor';
import AIChatbot from './components/ui/AIChatbot';
import Footer from './components/ui/Footer';
import Hero from './components/sections/Hero';
import { SkeletonCard } from './components/ui/Skeleton';

// Lazy-loaded sections for performance
const About = lazy(() => import('./components/sections/About'));
const Skills = lazy(() => import('./components/sections/Skills'));
const Projects = lazy(() => import('./components/sections/Projects'));
const Experience = lazy(() => import('./components/sections/Experience'));
const Playground = lazy(() => import('./components/sections/Playground'));
const Contact = lazy(() => import('./components/sections/Contact'));

function SectionFallback() {
  return (
    <div className="section">
      <div className="container">
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: 24 }}>
          {[1, 2, 3].map(i => <SkeletonCard key={i} />)}
        </div>
      </div>
    </div>
  );
}

export default function App() {
  const { theme, toggleTheme } = useTheme();
  const { isOpen: cmdOpen, setIsOpen: setCmdOpen } = useCommandPalette();

  return (
    <>
      {/* Custom cursor (desktop only) */}
      <CustomCursor />

      {/* Navigation */}
      <Navbar
        theme={theme}
        onToggleTheme={toggleTheme}
        onOpenCmd={() => setCmdOpen(true)}
      />

      {/* Command Palette */}
      <CommandPalette
        isOpen={cmdOpen}
        onClose={() => setCmdOpen(false)}
        theme={theme}
        onToggleTheme={toggleTheme}
      />

      {/* Theme Customizer */}
      <ThemeCustomizer />

      {/* AI Chatbot */}
      <AIChatbot />

      {/* Main Content */}
      <main>
        {/* Hero — eager loaded (above fold) */}
        <Hero />

        {/* All other sections — lazy loaded */}
        <Suspense fallback={<SectionFallback />}>
          <About />
        </Suspense>

        <Suspense fallback={<SectionFallback />}>
          <Skills />
        </Suspense>

        <Suspense fallback={<SectionFallback />}>
          <Projects />
        </Suspense>

        <Suspense fallback={<SectionFallback />}>
          <Experience />
        </Suspense>

        <Suspense fallback={<SectionFallback />}>
          <Playground />
        </Suspense>

        <Suspense fallback={<SectionFallback />}>
          <Contact />
        </Suspense>
      </main>

      <Footer />
    </>
  );
}
