"use client";

import { useState } from "react";

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();

    setSubmitted(true);
    e.target.reset();
  };

  return (
    <main className="min-h-screen bg-slate-50 py-16 dark:bg-slate-950">
      <div className="mx-auto max-w-6xl px-6">

        {/* Header */}
        <section className="mb-12 text-center">
          <span className="inline-block rounded-full bg-blue-100 px-4 py-2 text-sm font-semibold text-blue-700 dark:bg-blue-900 dark:text-blue-300">
            Contact Us
          </span>

          <h1 className="mt-5 text-4xl font-bold md:text-5xl">
            We wpuld Love to Hear From You
          </h1>

          <p className="mx-auto mt-4 max-w-2xl text-lg text-slate-600 dark:text-slate-400">
            Have a question, suggestion, or feedback? Send us a message
            and help us make KaarYab better.
          </p>
        </section>

        <div className="grid gap-10 lg:grid-cols-2">

          {/* Contact Information */}
          <div className="rounded-2xl border bg-white p-8 shadow-sm dark:border-slate-800 dark:bg-slate-900">

            <h2 className="text-2xl font-bold">
              Get in Touch
            </h2>

            <p className="mt-3 leading-7 text-slate-600 dark:text-slate-400">
              Whether you found a problem, want to suggest an opportunity, or simply want to give feedback, we would be happy to hear from you.
            </p>

            <div className="mt-8 space-y-6">

              <div className="flex gap-4">
                <div className="text-2xl">📧</div>

                <div>
                  <h3 className="font-semibold">Email</h3>
                  <p className="text-slate-600 dark:text-slate-400">
                    info@kaaryab.af
                  </p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="text-2xl">📍</div>

                <div>
                  <h3 className="font-semibold">Location</h3>
                  <p className="text-slate-600 dark:text-slate-400">
                    Afghanistan
                  </p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="text-2xl">💬</div>

                <div>
                  <h3 className="font-semibold">Feedback</h3>
                  <p className="text-slate-600 dark:text-slate-400">
                    Your feedback helps improve KaarYab.
                  </p>
                </div>
              </div>

            </div>
          </div>

          {/* Contact Form */}
          <div className="rounded-2xl border bg-white p-8 shadow-sm dark:border-slate-800 dark:bg-slate-900">

            <h2 className="text-2xl font-bold">
              Send a Message
            </h2>

            {submitted && (
              <div className="mt-5 rounded-xl border border-green-200 bg-green-50 p-4 text-green-700 dark:border-green-800 dark:bg-green-950 dark:text-green-300">
                ✅ Thank you! Your message has been submitted successfully.
              </div>
            )}

            <form
              onSubmit={handleSubmit}
              className="mt-6 space-y-5"
            >

              {/* Name */}
              <div>
                <label className="mb-2 block font-semibold">
                  Your Name
                </label>

                <input
                  type="text"
                  required
                  placeholder="Enter your name"
                  className="w-full rounded-xl border bg-transparent p-3 outline-none transition focus:border-blue-500"
                />
              </div>

              {/* Email */}
              <div>
                <label className="mb-2 block font-semibold">
                  Email Address
                </label>

                <input
                  type="email"
                  required
                  placeholder="example@email.com"
                  className="w-full rounded-xl border bg-transparent p-3 outline-none transition focus:border-blue-500"
                />
              </div>

              {/* Subject */}
              <div>
                <label className="mb-2 block font-semibold">
                  Subject
                </label>

                <input
                  type="text"
                  required
                  placeholder="What is your message about?"
                  className="w-full rounded-xl border bg-transparent p-3 outline-none transition focus:border-blue-500"
                />
              </div>

              {/* Message */}
              <div>
                <label className="mb-2 block font-semibold">
                  Message
                </label>

                <textarea
                  required
                  rows={5}
                  placeholder="Write your message..."
                  className="w-full rounded-xl border bg-transparent p-3 outline-none transition focus:border-blue-500"
                />
              </div>

              <button
                type="submit"
                className="w-full rounded-xl bg-blue-600 py-3 font-semibold text-white transition hover:bg-blue-700"
              >
                Send Message
              </button>

            </form>
          </div>

        </div>
      </div>
    </main>
  );
}