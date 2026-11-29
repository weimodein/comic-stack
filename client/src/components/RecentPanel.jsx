import { Link } from 'react-router-dom';
import { useStacks } from '../context/StackContext.jsx';
import StackBadge from './StackBadge.jsx';

// Recently viewed (recentStack), last comic viewed on top.
export default function RecentPanel() {
  const { recent } = useStacks();
  return (
    <div className="flex flex-col gap-1.5">
      <div className="flex min-h-6 items-center justify-between">
        <span className="text-xs font-bold tracking-[1px] text-muted">RECENTLY VIEWED</span>
        {recent.size > 0 && (
          <button type="button" onClick={recent.clear} className="text-xs font-bold text-danger">
            Clear
          </button>
        )}
      </div>
      {recent.size === 0 ? (
        <p className="text-sm text-muted">Comics you open show up here.</p>
      ) : (
        <ol className="flex flex-col gap-1">
          {recent.items.map((c, i) => (
            <li key={c.id}>
              <Link to={`/comics/${c.id}`} className="flex min-h-11 items-center gap-2.5 rounded-lg bg-surface px-2.5 hover:text-accent">
                <StackBadge position={i + 1} className="shrink-0" />
                <span className="truncate text-sm font-semibold">{c.title}</span>
              </Link>
            </li>
          ))}
        </ol>
      )}
    </div>
  );
}
