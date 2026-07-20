export default function SectionHeading({
  title,
  subtitle,
  center = true,
}) {
  return (
    <div
      className={`mb-12 ${
        center ? "text-center" : ""
      }`}
    >
      <h2 className="text-4xl font-bold">
        {title}
      </h2>

      <p className="mt-3 text-slate-600 dark:text-slate-400">
        {subtitle}
      </p>
    </div>
  );
}