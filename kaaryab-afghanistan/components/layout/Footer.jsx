import Link from "next/link";
import { navigation } from "@/constants/navigation";
import { categories } from "@/constants/categories";
import { Mail, MapPin, Heart } from "lucide-react";

export default function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-950">
      <div className="mx-auto grid max-w-7xl gap-10 px-6 py-12 md:grid-cols-4">
        
        {/* About */}
        <div>
          <h2 className="mb-4 text-2xl font-bold text-blue-600">
            KaarYab 🇦🇫
          </h2>

          <p className="text-sm leading-6 text-slate-600 dark:text-slate-400">
            Helping Afghan youth discover jobs, internships,
            scholarships, remote work, and skill-building
            opportunities in one place.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="mb-4 text-lg font-semibold">
            Quick Links
          </h3>

          <ul className="space-y-2">
            {navigation.map((item) => (
              <li key={item.name}>
                <Link
                  href={item.href}
                  className="text-slate-600 transition hover:text-blue-600 dark:text-slate-400"
                >
                  {item.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Categories */}
        <div>
          <h3 className="mb-4 text-lg font-semibold">
            Categories
          </h3>

          <ul className="space-y-2">
            {categories.map((category) => (
              <li
                key={category}
                className="text-slate-600 dark:text-slate-400"
              >
                {category}
              </li>
            ))}
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h3 className="mb-4 text-lg font-semibold">
            Contact
          </h3>

          <div className="space-y-3 text-slate-600 dark:text-slate-400">
            <p className="flex items-center gap-2">
              <MapPin size={18} />
              Kabul, Afghanistan
            </p>

            <p className="flex items-center gap-2">
              <Mail size={18} />
              contact@kaaryab.af
            </p>
          </div>
        </div>

      </div>

      {/* Bottom */}
      <div className="border-t border-slate-200 py-5 text-center text-sm text-slate-500 dark:border-slate-800 dark:text-slate-400">
        <p className="flex items-center justify-center gap-2">
          © 2026 KaarYab Afghanistan • Built with
          <Heart size={16} className="text-red-500" />
          using Next.js
        </p>
      </div>
    </footer>
  );
}