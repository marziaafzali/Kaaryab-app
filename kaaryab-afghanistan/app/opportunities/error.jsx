"use client";

export default function Error({
  reset,
}) {
  return (
    <main className="flex min-h-[70vh] items-center justify-center px-6">
      <div className="max-w-md text-center">

        <div className="text-6xl">⚠️</div>

        <h1 className="mt-5 text-3xl font-bold">
          Something went wrong
        </h1>

        <p className="mt-3 text-slate-600 dark:text-slate-400">
          We couldn't load the opportunities. Please try again.
        </p>

        <button
          onClick={() => reset()}
          className="mt-6 rounded-xl bg-blue-600 px-6 py-3 font-semibold text-white hover:bg-blue-700"
        >
          Try Again
        </button>

      </div>
    </main>
  );
}