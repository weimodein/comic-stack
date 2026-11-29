import { Link } from 'react-router-dom';
import StackBadge from './StackBadge.jsx';

// Pastel cover blocks from mockup D, picked by id so a comic keeps its color.
const COVERS = ['#F2C6C2', '#C9D6EA', '#F4DEB3', '#C5DED4', '#D9CCEB', '#C9CFD8', '#F3D0BF', '#EFC9D8'];
export const coverColor = (id) => COVERS[(id - 1) % COVERS.length];

export default function ComicCard({ comic }) {
  return (
    <Link to={`/comics/${comic.id}`} className="group flex flex-col gap-2.5 rounded-[10px]">
      <div className="relative h-60 rounded-[10px]" style={{ background: coverColor(comic.id) }}>
        <StackBadge position={comic.position} className="absolute top-2.5 left-2.5" />
      </div>
      <div>
        <div className="text-[15px] font-bold group-hover:text-accent">{comic.title}</div>
        <div className="mt-0.5 text-[13px] text-muted">
          {comic.author} · {comic.genre} · {comic.category}
        </div>
      </div>
    </Link>
  );
}
