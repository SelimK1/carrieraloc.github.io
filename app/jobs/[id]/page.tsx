"use client";
import { jobs } from "@/lib/mock-data";
import { notFound } from "next/navigation";
import Link from "next/link";
import { MapPin, Clock, DollarSign, Building2, ArrowLeft } from "lucide-react";
import JobCard from "@/components/ui/JobCard";
import { useState } from "react";

export default function JobDetailPage({ params }: { params: { id: string } }) {
  const job = jobs.find((j) => j.id === params.id);
  if (!job) notFound();

  const [submitted, setSubmitted] = useState(false);
  const related = jobs.filter((j) => j.industry === job.industry && j.id !== job.id).slice(0, 3);

  return (
    <div className="max-w-6xl mx-auto px-4 py-10">
      <Link href="/jobs" className="inline-flex items-center gap-2 text-sm text-gray-500 hover:text-indigo-600 mb-6">
        <ArrowLeft className="w-4 h-4" /> Back to Jobs
      </Link>

      <div className="grid lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2">
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-8">
            <div className="flex items-start gap-4 mb-6">
              <div className="w-14 h-14 bg-indigo-100 rounded-xl flex items-center justify-center text-indigo-700 font-bold text-xl">
                {job.company.charAt(0)}
              </div>
              <div>
                <h1 className="text-2xl font-bold text-gray-900">{job.title}</h1>
                <p className="text-gray-500 mt-0.5">{job.company}</p>
              </div>
            </div>

            <div className="flex flex-wrap gap-3 mb-6 text-sm">
              <span className="flex items-center gap-1.5 text-gray-600"><MapPin className="w-4 h-4" />{job.location}</span>
              <span className="flex items-center gap-1.5 text-gray-600"><Clock className="w-4 h-4" />{job.duration}</span>
              <span className="flex items-center gap-1.5 text-green-600 font-medium"><DollarSign className="w-4 h-4" />{job.salary}</span>
            </div>

            <h2 className="font-semibold text-gray-900 mb-3">About the Role</h2>
            <p className="text-gray-600 leading-relaxed mb-6">{job.description}</p>

            <h2 className="font-semibold text-gray-900 mb-3">Requirements</h2>
            <ul className="flex flex-col gap-2 mb-8">
              {job.requirements.map((r, i) => (
                <li key={i} className="flex gap-2 text-sm text-gray-600">
                  <span className="text-indigo-600 font-bold">•</span>{r}
                </li>
              ))}
            </ul>

            {submitted ? (
              <div className="bg-green-50 border border-green-200 rounded-xl p-6 text-center">
                <p className="text-green-700 font-semibold text-lg mb-1">Application Sent!</p>
                <p className="text-green-600 text-sm">The employer will review your profile and reach out.</p>
              </div>
            ) : (
              <div className="bg-gray-50 rounded-xl p-6">
                <h2 className="font-semibold text-gray-900 mb-4">Apply Now</h2>
                <form className="flex flex-col gap-4" onSubmit={(e) => { e.preventDefault(); setSubmitted(true); }}>
                  <input required className="border border-gray-200 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-300" placeholder="Full Name" />
                  <input required type="email" className="border border-gray-200 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-300" placeholder="Email Address" />
                  <textarea className="border border-gray-200 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-300 resize-none" rows={4} placeholder="Cover letter (optional)" />
                  <button type="submit" className="bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg py-3 font-semibold transition-colors">
                    Submit Application
                  </button>
                </form>
              </div>
            )}
          </div>
        </div>

        <div className="flex flex-col gap-5">
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
            <div className="flex items-center gap-3 mb-4">
              <Building2 className="w-5 h-5 text-indigo-600" />
              <h3 className="font-semibold text-gray-900">Company Info</h3>
            </div>
            <div className="flex flex-col gap-2 text-sm text-gray-600">
              <div><span className="font-medium text-gray-800">Company:</span> {job.company}</div>
              <div><span className="font-medium text-gray-800">Industry:</span> {job.industry}</div>
              <div><span className="font-medium text-gray-800">Type:</span> {job.type}</div>
              <div><span className="font-medium text-gray-800">Posted:</span> {job.postedDate}</div>
              <div><span className="font-medium text-gray-800">Paid:</span> {job.isPaid ? "Yes" : "Stipend/Unpaid"}</div>
            </div>
          </div>

          {related.length > 0 && (
            <div>
              <h3 className="font-semibold text-gray-900 mb-3 text-sm">Related Jobs</h3>
              <div className="flex flex-col gap-3">
                {related.map((j) => <JobCard key={j.id} job={j} />)}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
