export default function CatBadge({ cat, label }) {
  return <span className={`cat-badge cat-${cat}`}>{label}</span>;
}
