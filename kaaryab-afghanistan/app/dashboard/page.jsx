"use client";
import Link from "next/link";
import { useState } from "react";
import OpportunityChart from "@/components/dashboard/OpportunityChart";
import CategoryBadge from "@/components/shared/CategoryBadge";


import {
  Briefcase,
  GraduationCap,
  Globe,
  BarChart3,
  Trophy,
  Plus,
  Search,
} from "lucide-react";

import { Pencil, Trash2 } from "lucide-react";
import Container from "@/components/shared/Container";
import SectionHeading from "@/components/shared/SectionHeading";
import DashboardCard from "@/components/dashboard/DashboardCard";
import { useOpportunities } from "@/context/OpportunityContext";
import ConfirmModal from "@/components/shared/ConfirmModal";


export default function DashboardPage() {
  const [openModal, setOpenModal] = useState(false);
const [selectedId, setSelectedId] = useState(null);
const {
  opportunities,
  deleteOpportunity,
} = useOpportunities();

  const total = opportunities.length;

  const jobs = opportunities.filter(
    (item) => item.category === "Job"
  ).length;

  const internships = opportunities.filter(
    (item) => item.category === "Internship"
  ).length;

  const scholarships = opportunities.filter(
    (item) => item.category === "Scholarship"
  ).length;

  const remote = opportunities.filter(
    (item) => item.type === "Remote"
  ).length;
  
  return (
    <Container className="py-16">
     <SectionHeading
  title="Dashboard"
  subtitle="Manage opportunities, monitor platform activity, and keep track of the latest opportunities across KaarYab Afghanistan."
/>

      <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-5">

  <DashboardCard
    title="Total Opportunities"
    value={total}
    icon={<BarChart3 size={28} />}
    color="text-blue-600"
  />

  <DashboardCard
    title="Jobs"
    value={jobs}
    icon={<Briefcase size={28} />}
    color="text-emerald-600"
  />

  <DashboardCard
    title="Internships"
    value={internships}
    icon={<GraduationCap size={28} />}
    color="text-violet-600"
  />

  <DashboardCard
    title="Scholarships"
    value={scholarships}
    icon={<Trophy size={28} />}
    color="text-orange-500"
  />

  <DashboardCard
    title="Remote"
    value={remote}
    icon={<Globe size={28} />}
    color="text-cyan-600"
  />

</div>

<div className="my-10 flex flex-wrap gap-4">

  <Link
    href="/add-opportunity"
    className="flex items-center gap-2 rounded-xl bg-blue-600 px-6 py-3 font-semibold text-white transition hover:bg-blue-700"
  >
    <Plus size={20} />
    Add Opportunity
  </Link>

  <Link
    href="/opportunities"
    className="flex items-center gap-2 rounded-xl border border-slate-300 px-6 py-3 font-semibold transition hover:bg-slate-100 dark:border-slate-700 dark:hover:bg-slate-800"
  >
    <Search size={20} />
    Browse Opportunities
  </Link>

</div>

  <OpportunityChart
  opportunities={opportunities}
/>

      <div className="mt-12 rounded-2xl border border-slate-200 bg-white p-6 shadow-md dark:border-slate-700 dark:bg-slate-900">
  <h2 className="mb-6 text-2xl font-bold">
    Recent Opportunities
  </h2>

  <div className="overflow-x-auto">
    <table className="w-full border-collapse">
      <thead>
  <tr className="border-b">
    <th className="py-3 text-left">Title</th>
    <th className="py-3 text-left">Category</th>
    <th className="py-3 text-left">Location</th>
    <th className="py-3 text-left">Deadline</th>
    <th className="py-3 text-center">Actions</th>
  </tr>
</thead>

      <tbody>
        {opportunities.slice(-5).reverse().map((item) => (
          <tr
  key={item.id}
  className="border-b hover:bg-slate-50 dark:hover:bg-slate-800"
>
  <td className="py-3 font-medium">
    {item.title}
  </td>

  <td>
  <CategoryBadge category={item.category} />
</td>

  <td>{item.location}</td>

  <td>{item.deadline}</td>

  <td>
    <div className="flex justify-center gap-2">

      <Link
  href={`/edit-opportunity/${item.id}`}
  className="rounded-lg bg-blue-100 p-2 text-blue-600 transition hover:bg-blue-200"
>
  <Pencil size={18} />
</Link>

      <button
  onClick={() => {
  setSelectedId(item.id);
  setOpenModal(true);
}}
  className="rounded-lg bg-red-100 p-2 text-red-600 transition hover:bg-red-200"
>
  <Trash2 size={18} />
</button>

    </div>
  </td>
</tr>
        ))}
      </tbody>
    </table>
  </div>
</div>
<ConfirmModal
  isOpen={openModal}
  title="Delete Opportunity"
  message="Are you sure you want to delete this opportunity? This action cannot be undone."
  onCancel={() => setOpenModal(false)}
  onConfirm={() => {
    deleteOpportunity(selectedId);
    setOpenModal(false);
  }}
/>
    </Container>
  );
}