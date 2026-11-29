import { Link, NavLink } from 'react-router-dom';
import ThemeToggle from './ThemeToggle.jsx';

const LINKS = [['comics', 'Comics'], ['genres', 'Genres'], ['categories', 'Categories'], ['admins', 'Admins']];
const plain = 'flex h-11 shrink-0 items-center rounded-[10px] px-3 text-sm font-bold hover:bg-surface';

// Header for /admin pages. Without `me` (login page) it shows only the brand, theme and a link to the site.
export default function AdminHeader({ me, onLogout }) {
  return (
    <header className="flex flex-wrap items-center gap-2 border-b border-border px-4 py-[18px] sm:flex-nowrap sm:gap-4 sm:px-10">
      <Link to={me ? '/admin/comics' : '/admin/login'} className="mr-2 flex items-center gap-2 text-xl font-extrabold tracking-[-0.5px]">
        <span>Stacks<span className="text-accent">.</span></span>
        <span className="rounded-[6px] bg-accent-soft px-2 py-[3px] text-xs font-extrabold text-accent">ADMIN</span>
      </Link>

      {me && (
        <nav className="order-last flex w-full gap-1 overflow-x-auto sm:order-none sm:w-auto">
          {LINKS.map(([kind, label]) => (
            <NavLink
              key={kind}
              to={`/admin/${kind}`}
              className={({ isActive }) =>
                `flex h-11 shrink-0 items-center rounded-[10px] px-3 text-sm font-bold ${isActive ? 'bg-accent-soft text-accent' : 'hover:bg-surface'}`}
            >
              {label}
            </NavLink>
          ))}
        </nav>
      )}

      <div className="ml-auto flex items-center gap-2">
        {me && <span className="hidden text-sm text-muted sm:inline">{me.username}</span>}
        <ThemeToggle />
        <Link to="/" className={plain}>View site</Link>
        {me && (
          <button type="button" onClick={onLogout} className="flex h-11 shrink-0 items-center rounded-[10px] bg-text px-4 text-sm font-bold text-bg">
            Log out
          </button>
        )}
      </div>
    </header>
  );
}
