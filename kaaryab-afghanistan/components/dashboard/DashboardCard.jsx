

export default function DashboardCard({
  title,
  value,
  icon,
  color = "text-blue-600",
}) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-md transition duration-300 hover:-translate-y-1 hover:shadow-xl dark:border-slate-700 dark:bg-slate-900">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-sm font-medium text-slate-500 dark:text-slate-400">
            {title}
          </p>

          <h2 className={`mt-4 text-4xl font-bold ${color}`}>
            {value}
          </h2>
        </div>

        <div className={`rounded-xl bg-slate-100 p-3 ${color} dark:bg-slate-800`}>
          {icon}
        </div>
      </div>
    </div>
  );
}