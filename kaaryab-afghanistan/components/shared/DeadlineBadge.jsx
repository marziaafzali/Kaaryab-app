export default function DeadlineBadge({ deadline }) {
  const today = new Date();
  const endDate = new Date(deadline);

  const diffTime = endDate - today;
  const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

  if (diffDays < 0) {
    return (
      <span className="rounded-full bg-red-100 px-3 py-1 text-xs font-semibold text-red-700 dark:bg-red-900 dark:text-red-300">
        Expired
      </span>
    );
  }

  if (diffDays === 0) {
    return (
      <span className="rounded-full bg-orange-100 px-3 py-1 text-xs font-semibold text-orange-700 dark:bg-orange-900 dark:text-orange-300">
        Expires Today
      </span>
    );
  }

  if (diffDays <= 7) {
    return (
      <span className="rounded-full bg-yellow-100 px-3 py-1 text-xs font-semibold text-yellow-700 dark:bg-yellow-900 dark:text-yellow-300">
        Expires in {diffDays} days
      </span>
    );
  }

  return null;
}