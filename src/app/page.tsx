"use client";

import StatsCard from "@/components/StatsCard";
import StatusBadge from "@/components/StatusBadge";
import { salaryReviews, mboReviews } from "@/data/mockData";
import Link from "next/link";

export default function Dashboard() {
  const pendingSalary = salaryReviews.filter((r) => r.status === "pending").length;
  const pendingMBO = mboReviews.filter((r) => r.status === "pending").length;
  const approvedTotal = [...salaryReviews, ...mboReviews].filter((r) => r.status === "approved").length;
  const totalBudgetImpact = salaryReviews
    .filter((r) => r.status === "approved" || r.status === "pending")
    .reduce((sum, r) => sum + (r.proposedSalary - r.employee.currentSalary), 0);

  const recentItems = [
    ...salaryReviews.map((r) => ({
      id: r.id,
      type: "Salary Review" as const,
      employee: r.employee.name,
      status: r.status,
      date: r.createdAt,
      href: "/salary-review",
    })),
    ...mboReviews.map((r) => ({
      id: r.id,
      type: "MBO Review" as const,
      employee: r.employee.name,
      status: r.status,
      date: r.createdAt,
      href: "/mbo",
    })),
  ].sort((a, b) => b.date.localeCompare(a.date));

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900">Dashboard</h1>
        <p className="text-gray-500 mt-1">Overview of compensation workflows</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <StatsCard title="Pending Salary Reviews" value={pendingSalary} color="yellow" />
        <StatsCard title="Pending MBO Reviews" value={pendingMBO} color="yellow" />
        <StatsCard title="Approved (Total)" value={approvedTotal} color="green" />
        <StatsCard
          title="Budget Impact"
          value={`${totalBudgetImpact.toLocaleString()} PLN`}
          subtitle="Monthly increase"
          color="blue"
        />
      </div>

      <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
        <div className="px-6 py-4 border-b border-gray-200">
          <h2 className="text-lg font-semibold text-gray-900">Recent Activity</h2>
        </div>
        <table className="w-full">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Employee</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Type</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Status</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Date</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {recentItems.map((item) => (
              <tr key={item.id} className="hover:bg-gray-50">
                <td className="px-6 py-4 text-sm font-medium text-gray-900">{item.employee}</td>
                <td className="px-6 py-4 text-sm text-gray-600">{item.type}</td>
                <td className="px-6 py-4">
                  <StatusBadge status={item.status} />
                </td>
                <td className="px-6 py-4 text-sm text-gray-500">{item.date}</td>
                <td className="px-6 py-4">
                  <Link href={item.href} className="text-sm text-blue-600 hover:text-blue-800 font-medium">
                    View
                  </Link>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
