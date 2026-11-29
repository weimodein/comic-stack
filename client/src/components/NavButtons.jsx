import { useStacks } from '../context/StackContext.jsx';

const button =
  'grid h-11 w-11 shrink-0 place-items-center rounded-[10px] bg-surface disabled:cursor-not-allowed disabled:opacity-40';

// In-app Back / Forward, driven by backStack and forwardStack. Disabled when a stack is empty.
export default function NavButtons() {
  const { back, forward } = useStacks();
  return (
    <div className="flex gap-2">
      <button type="button" onClick={back.go} disabled={back.size === 0} aria-label="Back" className={button}>
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
          <path d="M15 18l-6-6 6-6" />
        </svg>
      </button>
      <button type="button" onClick={forward.go} disabled={forward.size === 0} aria-label="Forward" className={button}>
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
          <path d="M9 18l6-6-6-6" />
        </svg>
      </button>
    </div>
  );
}
