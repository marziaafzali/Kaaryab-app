export default function EmptyState({
  title = "No opportunities found",
  message = "There are currently no opportunities to display.",
  buttonText,
  onButtonClick,
}) {
  return (
    <div className="rounded-2xl border border-dashed p-12 text-center dark:border-slate-700">

      <div className="text-6xl">📭</div>

      <h2 className="mt-5 text-2xl font-bold">
        {title}
      </h2>

      <p className="mx-auto mt-3 max-w-md text-slate-500 dark:text-slate-400">
        {message}
      </p>

      {buttonText && onButtonClick && (
        <button
          onClick={onButtonClick}
          className="mt-6 rounded-xl bg-blue-600 px-6 py-3 font-semibold text-white hover:bg-blue-700"
        >
          {buttonText}
        </button>
      )}

    </div>
  );
}