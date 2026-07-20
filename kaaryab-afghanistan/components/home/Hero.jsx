import Link from "next/link";
import { Briefcase, GraduationCap, ArrowRight } from "lucide-react";
import Container from "@/components/shared/Container";

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-blue-600 via-sky-500 to-cyan-500 text-white">
      <Container className="py-24">

        <div className="grid items-center gap-12 lg:grid-cols-2">

          {/* Left Content */}
          <div>

            <span className="inline-block rounded-full bg-white/20 px-4 py-2 text-sm font-medium backdrop-blur">
              🇦🇫 Opportunity Finder Platform
            </span>

            <h1 className="mt-6 text-5xl font-extrabold leading-tight lg:text-6xl">
              Helping Afghan Youth
              <br />
              Find Better Opportunities
            </h1>

            <p className="mt-6 max-w-xl text-lg text-blue-100">
              Discover jobs, internships, scholarships,
              remote work, online courses, and training
              programs from trusted organizations in one place.
            </p>

            <div className="mt-8 flex flex-wrap gap-4">

              <Link
                href="/opportunities"
                className="rounded-xl bg-white px-6 py-3 font-semibold text-blue-600 transition hover:scale-105 hover:shadow-xl"
              >
                Browse Opportunities
              </Link>

              <Link
                href="/add-opportunity"
                className="flex items-center gap-2 rounded-xl border border-white px-6 py-3 font-semibold transition hover:bg-white hover:text-blue-600"
              >
                Add Opportunity
                <ArrowRight size={18} />
              </Link>

            </div>

            {/* Stats */}
            <div className="mt-12 flex flex-wrap gap-8">

              <div>
                <h3 className="text-3xl font-bold">1200+</h3>
                <p className="text-blue-100">Jobs</p>
              </div>

              <div>
                <h3 className="text-3xl font-bold">350+</h3>
                <p className="text-blue-100">Scholarships</p>
              </div>

              <div>
                <h3 className="text-3xl font-bold">800+</h3>
                <p className="text-blue-100">Remote</p>
              </div>

            </div>

          </div>

          {/* Right Side */}
          <div className="flex justify-center">

            <div className="rounded-3xl bg-white/10 p-10 backdrop-blur-md shadow-2xl">

              <div className="space-y-6">

                <div className="flex items-center gap-4 rounded-xl bg-white/20 p-4">

                  <Briefcase size={40} />

                  <div>
                    <h3 className="font-bold">
                      Frontend Developer
                    </h3>

                    <p className="text-sm text-blue-100">
                      Remote • Kabul Tech
                    </p>

                  </div>

                </div>

                <div className="flex items-center gap-4 rounded-xl bg-white/20 p-4">

                  <GraduationCap size={40} />

                  <div>

                    <h3 className="font-bold">
                      Women in Tech Scholarship
                    </h3>

                    <p className="text-sm text-blue-100">
                      Online
                    </p>

                  </div>

                </div>

              </div>

            </div>

          </div>

        </div>

      </Container>
    </section>
  );
}