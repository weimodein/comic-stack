import { useEffect, useState } from 'react';
import { Routes, Route } from 'react-router-dom';
import { useTheme } from './hooks/useTheme.js';

// M0 app shell. Pages arrive in M3 (catalog) and M5 (admin).
function Home() {
  const [api, setApi] = useState('checking…');

  useEffect(() => {
    fetch('/api/health')
      .then((res) => res.json())
      .then((data) => setApi(data.status))
      .catch(() => setApi('offline'));
  }, []);

  return (
    <main className="mx-auto max-w-5xl px-4 py-16 sm:px-10">
      <h1 className="text-3xl font-extrabold tracking-tight">The Stack</h1>
      <p className="mt-2 text-muted">Comic catalog coming in M3.</p>
      <p className="mt-6 inline-flex items-center gap-2 rounded-[10px] bg-surface px-3 py-2 text-sm font-bold">
        API: <span className={api === 'ok' ? 'text-accent' : 'text-danger'}>{api}</span>
      </p>
    </main>
  );
}

export default function App() {
  const { dark, toggle } = useTheme();

  return (
    <div className="min-h-screen">
      <header className="flex items-center gap-4 border-b border-border px-4 py-4 sm:px-10">
        <div className="text-xl font-extrabold tracking-tight">
          Stacks<span className="text-accent">.</span>
        </div>
        <button
          type="button"
          onClick={toggle}
          aria-label={dark ? 'Switch to light mode' : 'Switch to dark mode'}
          className="ml-auto grid h-11 w-11 place-items-center rounded-[10px] bg-surface"
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
            {dark ? (
              <>
                <circle cx="12" cy="12" r="4" />
                <path d="M12 2v2M12 20v2M2 12h2M20 12h2M5 5l1.5 1.5M17.5 17.5L19 19M5 19l1.5-1.5M17.5 6.5L19 5" />
              </>
            ) : (
              <path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z" />
            )}
          </svg>
        </button>
      </header>
      <Routes>
        <Route path="/" element={<Home />} />
      </Routes>
    </div>
  );
}
