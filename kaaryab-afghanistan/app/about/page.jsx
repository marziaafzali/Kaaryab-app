import Link from "next/link";

export const metadata = {
  title: "About | KaarYab Afghanistan",
  description:
    "Learn about KaarYab Afghanistan and how it helps people discover opportunities.",
};

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-slate-50 py-16 dark:bg-slate-950">
      <div className="mx-auto max-w-6xl px-6">

        {/* Hero */}
        <section className="mb-16 text-center">
          <span className="inline-block rounded-full bg-blue-100 px-4 py-2 text-sm font-semibold text-blue-700 dark:bg-blue-900 dark:text-blue-300">
            About KaarYab
          </span>

          <h1 className="mt-5 text-4xl font-bold tracking-tight md:text-5xl">
            Connecting Afghan Youth With Opportunities
          </h1>

          <p className="mx-auto mt-5 max-w-3xl text-lg leading-8 text-slate-600 dark:text-slate-400">
            KaarYab Afghanistan is an opportunity finder platform designed
            to help students, graduates, job seekers, and organizations
            discover useful opportunities in one place.
          </p>
        </section>

        {/* Mission */}
        <section className="grid gap-8 md:grid-cols-2">

          <div className="rounded-2xl border bg-white p-8 shadow-sm dark:border-slate-800 dark:bg-slate-900">
            <div className="mb-4 text-4xl">🎯</div>

            <h2 className="mb-3 text-2xl font-bold">
              Our Mission
            </h2>

            <p className="leading-7 text-slate-600 dark:text-slate-400">
              Our mission is to make opportunities easier to discover.
              KaarYab brings jobs, internships, scholarships, online
              courses, remote work, training programs, and volunteer
              opportunities together in a simple and accessible platform.
            </p>
          </div>

          <div className="rounded-2xl border bg-white p-8 shadow-sm dark:border-slate-800 dark:bg-slate-900">
            <div className="mb-4 text-4xl">💡</div>

            <h2 className="mb-3 text-2xl font-bold">
              Why KaarYab?
            </h2>

            <p className="leading-7 text-slate-600 dark:text-slate-400">
              Many opportunities are scattered across different websites,
              social media pages, and online communities. KaarYab aims to
              organize this information so users can search, filter, save,
              and discover opportunities more easily.
            </p>
          </div>

        </section>

        {/* Who We Help */}
        <section className="mt-16">
          <h2 className="text-center text-3xl font-bold">
            Who Can Use KaarYab?
          </h2>

          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">

            {[
              ["🎓", "Students", "Find scholarships, courses, and internships."],
              ["💼", "Job Seekers", "Discover jobs and career opportunities."],
              ["🌍", "Remote Workers", "Find remote work and online opportunities."],
              ["🏢", "Organizations", "Share useful opportunities with others."],
            ].map(([icon, title, description]) => (
              <div
                key={title}
                className="rounded-2xl border bg-white p-6 text-center shadow-sm dark:border-slate-800 dark:bg-slate-900"
              >
                <div className="text-3xl">{icon}</div>

                <h3 className="mt-4 font-bold">
                  {title}
                </h3>

                <p className="mt-2 text-sm leading-6 text-slate-600 dark:text-slate-400">
                  {description}
                </p>
              </div>
            ))}

          </div>
        </section>

        {/* CTA */}
        <section className="mt-16 rounded-3xl bg-blue-600 p-10 text-center text-white">
          <h2 className="text-3xl font-bold">
            Start Finding Your Next Opportunity
          </h2>

          <p className="mx-auto mt-3 max-w-2xl text-blue-100">
            Explore available opportunities and take the next step
            toward your education and career goals.
          </p>

          <Link
            href="/opportunities"
            className="mt-6 inline-block rounded-xl bg-white px-6 py-3 font-semibold text-blue-600 transition hover:bg-blue-50"
          >
            Explore Opportunities
          </Link>
        </section>

      </div>
    </main>
  );
}