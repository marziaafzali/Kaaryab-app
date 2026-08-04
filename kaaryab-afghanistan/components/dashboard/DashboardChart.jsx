"use client";

import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
} from "recharts";

export default function OpportunityChart({ opportunities }) {
  const data = [
    {
      name: "Jobs",
      value: opportunities.filter(
        (item) => item.category === "Job"
      ).length,
    },
    {
      name: "Internships",
      value: opportunities.filter(
        (item) => item.category === "Internship"
      ).length,
    },
    {
      name: "Scholarships",
      value: opportunities.filter(
        (item) => item.category === "Scholarship"
      ).length,
    },
    {
      name: "Remote",
      value: opportunities.filter(
        (item) => item.type === "Remote"
      ).length,
    },
    {
      name: "Training",
      value: opportunities.filter(
        (item) => item.category === "Training"
      ).length,
    },
  ];

  return (
    <div className="mt-10 rounded-2xl border border-slate-200 bg-white p-6 shadow-md dark:border-slate-700 dark:bg-slate-900">
      <h2 className="mb-6 text-2xl font-bold">
        Opportunity Statistics
      </h2>

      <div className="h-80">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data}>
            <CartesianGrid strokeDasharray="3 3" />

            <XAxis dataKey="name" />

            <YAxis allowDecimals={false} />

            <Tooltip />

            <Bar
              dataKey="value"
              radius={[8, 8, 0, 0]}
              fill="#2563eb"
            />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}