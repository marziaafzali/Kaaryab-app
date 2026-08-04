"use client";

export default function Error({ reset }) {
  return (
    <main className="flex min-h-[70vh] items-center justify-center px-6">
      <div className="text-center">

        <div className="text-6xl">⚠️</div>

        <h1 className="mt-4 text-3xl font-bold">
          Dashboard Error
        </h1>

        <p className="mt-3 text-slate-600 dark:text-slate-400">
          Something went wrong while loading your dashboard.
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