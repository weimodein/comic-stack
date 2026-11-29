const label = 'text-xs font-bold tracking-[1px] text-muted';

// Left column: genre list + category select, both in stack order (top first).
// value = { genre, category } as id strings ('' = all); onChange(key, id).
// children render under the category select (the Recently viewed panel).
export default function FilterBar({ genres, categories, value, onChange, children }) {
  const genreButton = (id, name) => {
    const selected = value.genre === id;
    return (
      <li key={id || 'all'}>
        <button
          type="button"
          aria-pressed={selected}
          onClick={() => onChange('genre', id)}
          className={`flex min-h-9 w-full items-center rounded-lg px-2.5 text-left text-sm font-semibold ${
            selected ? 'bg-accent-soft text-accent' : 'hover:bg-surface'
          }`}
        >
          {name}
        </button>
      </li>
    );
  };

  return (
    <aside className="flex flex-col gap-7 border-border px-4 pt-6 sm:px-10 md:w-[250px] md:shrink-0 md:overflow-y-auto md:border-r md:py-8 md:pr-6">
      <div className="flex flex-col gap-1.5">
        <div className={label}>GENRE</div>
        <ul className="flex flex-wrap gap-1 md:flex-col">
          {genreButton('', 'All genres')}
          {genres.map((g) => genreButton(String(g.id), g.name))}
        </ul>
      </div>
      <label className={`flex flex-col gap-1.5 ${label}`}>
        CATEGORY
        <select
          value={value.category}
          onChange={(e) => onChange('category', e.target.value)}
          className="h-11 rounded-[10px] border border-border bg-bg px-2.5 text-sm font-semibold tracking-normal text-text"
        >
          <option value="">All categories</option>
          {categories.map((c) => (
            <option key={c.id} value={c.id}>{c.name}</option>
          ))}
        </select>
      </label>
      {children}
    </aside>
  );
}
