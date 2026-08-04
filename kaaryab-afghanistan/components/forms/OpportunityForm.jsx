"use client";

import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import { useOpportunities } from "@/context/OpportunityContext";
import { opportunitySchema } from "@/lib/opportunitySchema";

export default function OpportunityForm({
  defaultValues,
  onSubmitForm,
  buttonText = "Add Opportunity",
}) {
  const router = useRouter();
  const { addOpportunity } = useOpportunities();

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(opportunitySchema),
    defaultValues,
  });

  const handleFormSubmit = (data) => {
    const newOpportunity = {
      ...data,
      id: defaultValues?.id || Date.now().toString(),
      featured: defaultValues?.featured || false,
      requirements: Array.isArray(data.requirements)
        ? data.requirements
        : data.requirements.split(",").map((item) => item.trim()),
      tags: [data.category],
    };

    if (onSubmitForm) {
      onSubmitForm(newOpportunity);
    } else {
      addOpportunity(newOpportunity);
    }

    reset();

    router.push("/dashboard");
  };

  return (
    <form
      onSubmit={handleSubmit(handleFormSubmit)}
      className="mx-auto max-w-3xl space-y-6 rounded-2xl border bg-white p-8 shadow-lg dark:border-slate-700 dark:bg-slate-900"
    >
      {/* Title */}
      <div>
        <label className="mb-2 block font-semibold">Title</label>

        <input
          {...register("title")}
          className="w-full rounded-lg border p-3"
        />

        {errors.title && (
          <p className="mt-1 text-sm text-red-500">
            {errors.title.message}
          </p>
        )}
      </div>

      {/* Organization */}
      <div>
        <label className="mb-2 block font-semibold">
          Organization
        </label>

        <input
          {...register("organization")}
          className="w-full rounded-lg border p-3"
        />

        {errors.organization && (
          <p className="mt-1 text-sm text-red-500">
            {errors.organization.message}
          </p>
        )}
      </div>

      {/* Category */}
      <div>
        <label className="mb-2 block font-semibold">
          Category
        </label>

        <select
          {...register("category")}
          className="w-full rounded-lg border p-3"
        >
          <option value="">Select Category</option>
          <option>Job</option>
          <option>Internship</option>
          <option>Scholarship</option>
          <option>Remote Work</option>
          <option>Online Course</option>
          <option>Volunteer</option>
          <option>Training</option>
        </select>

        {errors.category && (
          <p className="mt-1 text-sm text-red-500">
            {errors.category.message}
          </p>
        )}
      </div>

      {/* Location */}
      <div>
        <label className="mb-2 block font-semibold">
          Location
        </label>

        <input
          {...register("location")}
          className="w-full rounded-lg border p-3"
        />

        {errors.location && (
          <p className="mt-1 text-sm text-red-500">
            {errors.location.message}
          </p>
        )}
      </div>

      {/* Type */}
      <div>
        <label className="mb-2 block font-semibold">Type</label>

        <select
          {...register("type")}
          className="w-full rounded-lg border p-3"
        >
          <option value="">Select Type</option>
          <option>Remote</option>
          <option>On-site</option>
          <option>Hybrid</option>
        </select>

        {errors.type && (
          <p className="mt-1 text-sm text-red-500">
            {errors.type.message}
          </p>
        )}
      </div>

      {/* Deadline */}
      <div>
        <label className="mb-2 block font-semibold">
          Deadline
        </label>

        <input
          type="date"
          {...register("deadline")}
          className="w-full rounded-lg border p-3"
        />

        {errors.deadline && (
          <p className="mt-1 text-sm text-red-500">
            {errors.deadline.message}
          </p>
        )}
      </div>

      {/* Description */}
      <div>
        <label className="mb-2 block font-semibold">
          Description
        </label>

        <textarea
          rows={5}
          {...register("description")}
          className="w-full rounded-lg border p-3"
        />

        {errors.description && (
          <p className="mt-1 text-sm text-red-500">
            {errors.description.message}
          </p>
        )}
      </div>

      {/* Requirements */}
      <div>
        <label className="mb-2 block font-semibold">
          Requirements (comma separated)
        </label>

        <input
          {...register("requirements")}
          placeholder="React, HTML, CSS"
          className="w-full rounded-lg border p-3"
        />

        {errors.requirements && (
          <p className="mt-1 text-sm text-red-500">
            {errors.requirements.message}
          </p>
        )}
      </div>

      {/* Apply Link */}
      <div>
        <label className="mb-2 block font-semibold">
          Apply Link
        </label>

        <input
          {...register("applyLink")}
          placeholder="https://example.com"
          className="w-full rounded-lg border p-3"
        />

        {errors.applyLink && (
          <p className="mt-1 text-sm text-red-500">
            {errors.applyLink.message}
          </p>
        )}
      </div>

      <button
        type="submit"
        className="w-full rounded-xl bg-blue-600 py-3 font-semibold text-white transition hover:bg-blue-700"
      >
        {buttonText}
      </button>
    </form>
  );
}