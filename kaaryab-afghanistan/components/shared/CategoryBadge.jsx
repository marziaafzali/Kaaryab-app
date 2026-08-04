export default function CategoryBadge({ category }) {
  const styles = {
    Job: "bg-blue-100 text-blue-700 dark:bg-blue-900 dark:text-blue-300",

    Internship:
      "bg-purple-100 text-purple-700 dark:bg-purple-900 dark:text-purple-300",

    Scholarship:
      "bg-yellow-100 text-yellow-700 dark:bg-yellow-900 dark:text-yellow-300",

    "Remote Work":
      "bg-green-100 text-green-700 dark:bg-green-900 dark:text-green-300",

    "Online Course":
      "bg-indigo-100 text-indigo-700 dark:bg-indigo-900 dark:text-indigo-300",

    Volunteer:
      "bg-red-100 text-red-700 dark:bg-red-900 dark:text-red-300",

    Training:
      "bg-orange-100 text-orange-700 dark:bg-orange-900 dark:text-orange-300",
  };

  return (
    <span
      className={`rounded-full px-3 py-1 text-sm font-semibold ${
        styles[category] ||
        "bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300"
      }`}
    >
      {category}
    </span>
  );
}