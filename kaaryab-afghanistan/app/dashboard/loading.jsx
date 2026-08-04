export default function Loading() {
  return (
    <main className="min-h-screen bg-slate-50 py-16 dark:bg-slate-950">
      <div className="mx-auto max-w-7xl px-6">

        <div className="h-10 w-56 animate-pulse rounded-lg bg-slate-200 dark:bg-slate-800" />

        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {[1, 2, 3, 4].map((item) => (
            <div
              key={item}
              className="h-32 animate-pulse rounded-2xl bg-slate-200 dark:bg-slate-800"
            />
          ))}
        </div>

        <div className="mt-10 h-96 animate-pulse rounded-2xl bg-slate-200 dark:bg-slate-800" />

      </div>
    </main>
  );
}