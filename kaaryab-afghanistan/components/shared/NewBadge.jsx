export default function NewBadge({ id }) {
  const created = Number(id);

  if (isNaN(created)) return null;

  const days =
    (Date.now() - created) / (1000 * 60 * 60 * 24);

  if (days <= 7) {
    return (
      <span className="rounded-full bg-green-100 px-3 py-1 text-xs font-semibold text-green-700 dark:bg-green-900 dark:text-green-300">
        NEW
      </span>
    );
  }

  return null;
}