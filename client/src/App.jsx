import { useEffect, useState } from 'react';
import { Link, Route, Routes, useLocation, useNavigate, useSearchParams } from 'react-router-dom';
import NavButtons from './components/NavButtons.jsx';
import ThemeToggle from './components/ThemeToggle.jsx';
import { useStacks } from './context/StackContext.jsx';
import Catalog from './pages/user/Catalog.jsx';
import ComicDetails from './pages/user/ComicDetails.jsx';
import ReadingPile from './pages/user/ReadingPile.jsx';

// Header search writes ?q= into the catalog URL, so it works from any page.
function SearchBox() {
  const [params] = useSearchParams();
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const urlQ = pathname === '/' ? params.get('q') ?? '' : '';
  const [text, setText] = useState(urlQ);

  useEffect(() => setText(urlQ), [urlQ]);

  const onChange = (e) => {
    setText(e.target.value);
    const next = new URLSearchParams(pathname === '/' ? params : undefined);
    if (e.target.value.trim()) next.set('q', e.target.value); else next.delete('q');
    const qs = next.toString();
    navigate(qs ? `/?${qs}` : '/', { replace: pathname === '/' });
  };

  return (
    <label className="order-last flex h-11 w-full items-center gap-2.5 rounded-[10px] bg-surface px-4 sm:order-none sm:mx-auto sm:max-w-[520px] sm:flex-1">
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="shrink-0 text-muted" aria-hidden="true">
        <circle cx="11" cy="11" r="7" />
        <path d="M20 20l-4-4" />
      </svg>
      <input
        type="search"
        value={text}
        onChange={onChange}
        aria-label="Search comics"
        placeholder="Search by title or author"
        className="min-w-0 flex-1 bg-transparent text-[15px] font-medium outline-none placeholder:text-muted"
      />
    </label>
  );
}

export default function App() {
  const { pile } = useStacks();
  return (
    <div className="min-h-screen">
      <header className="flex flex-wrap items-center gap-3 border-b border-border px-4 py-[18px] sm:flex-nowrap sm:gap-5 sm:px-10">
        <Link to="/" className="text-xl font-extrabold tracking-[-0.5px]">
          Stacks<span className="text-accent">.</span>
        </Link>
        <div className="mr-auto sm:mr-0">
          <NavButtons />
        </div>
        <SearchBox />
        <ThemeToggle />
        <Link
          to="/pile"
          className="flex h-11 shrink-0 items-center gap-2 rounded-[10px] bg-text px-4 text-sm font-bold text-bg"
        >
          Reading pile
          {pile.size > 0 && (
            <span className="rounded-[6px] bg-bg px-1.5 py-px text-xs font-extrabold text-text">{pile.size}</span>
          )}
        </Link>
      </header>
      <Routes>
        <Route path="/" element={<Catalog />} />
        <Route path="/comics/:id" element={<ComicDetails />} />
        <Route path="/pile" element={<ReadingPile />} />
      </Routes>
    </div>
  );
}
