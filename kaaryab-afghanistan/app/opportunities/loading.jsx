export default function Loading() {
  return (
    <main className="min-h-screen bg-slate-50 py-16 dark:bg-slate-950">
      <div className="mx-auto max-w-7xl px-6">

        <div className="mb-10">
          <div className="h-10 w-64 animate-pulse rounded-lg bg-slate-200 dark:bg-slate-800" />
          <div className="mt-3 h-5 w-96 max-w-full animate-pulse rounded bg-slate-200 dark:bg-slate-800" />
        </div>

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {[1, 2, 3, 4, 5, 6].map((item) => (
            <div
              key={item}
              className="animate-pulse rounded-2xl border bg-white p-6 dark:border-slate-800 dark:bg-slate-900"
            >
              <div className="h-6 w-24 rounded-full bg-slate-200 dark:bg-slate-800" />

              <div className="mt-6 h-7 w-3/4 rounded bg-slate-200 dark:bg-slate-800" />

              <div className="mt-4 h-4 w-1/2 rounded bg-slate-200 dark:bg-slate-800" />

              <div className="mt-3 h-4 w-2/3 rounded bg-slate-200 dark:bg-slate-800" />

              <div className="mt-6 h-16 rounded bg-slate-200 dark:bg-slate-800" />

              <div className="mt-6 h-10 w-32 rounded-xl bg-slate-200 dark:bg-slate-800" />
            </div>
          ))}
        </div>

      </div>
    </main>
  );
}