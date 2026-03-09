"use client";

import { useState } from "react";
import StatusBadge from "@/components/StatusBadge";
import { salaryReviews as initialReviews } from "@/data/mockData";
import { SalaryReview, WorkflowStatus } from "@/types/compensation";

export default function SalaryReviewPage() {
  const [reviews, setReviews] = useState<SalaryReview[]>(initialReviews);
  const [selectedReview, setSelectedReview] = useState<SalaryReview | null>(null);
  const [filterStatus, setFilterStatus] = useState<WorkflowStatus | "all">("all");

  const filtered = filterStatus === "all" ? reviews : reviews.filter((r) => r.status === filterStatus);

  function updateStatus(id: string, newStatus: WorkflowStatus) {
    setReviews((prev) =>
      prev.map((r) =>
        r.id === id ? { ...r, status: newStatus, approvedBy: newStatus === "approved" ? "Jan Nowak" : r.approvedBy } : r
      )
    );
    if (selectedReview?.id === id) {
      setSelectedReview((prev) => (prev ? { ...prev, status: newStatus } : null));
    }
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Salary Reviews</h1>
          <p className="text-gray-500 mt-1">Manage salary review requests</p>
        </div>
      </div>

      <div className="flex gap-2 mb-6">
        {(["all", "draft", "pending", "approved", "rejected"] as const).map((status) => (
          <button
            key={status}
            onClick={() => setFilterStatus(status)}
            className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-colors ${
              filterStatus === status
                ? "bg-blue-600 text-white"
                : "bg-gray-100 text-gray-600 hover:bg-gray-200"
            }`}
          >
            {status === "all" ? "All" : status.charAt(0).toUpperCase() + status.slice(1)}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-3">
          {filtered.map((review) => (
            <div
              key={review.id}
              onClick={() => setSelectedReview(review)}
              className={`bg-white rounded-xl border p-5 cursor-pointer transition-all hover:shadow-md ${
                selectedReview?.id === review.id ? "border-blue-500 ring-2 ring-blue-100" : "border-gray-200"
              }`}
            >
              <div className="flex items-start justify-between">
                <div>
                  <h3 className="font-semibold text-gray-900">{review.employee.name}</h3>
                  <p className="text-sm text-gray-500">
                    {review.employee.position} &middot; {review.employee.department}
                  </p>
                </div>
                <StatusBadge status={review.status} />
              </div>
              <div className="mt-3 flex items-center gap-6 text-sm">
                <div>
                  <span className="text-gray-500">Current: </span>
                  <span className="font-medium">{review.employee.currentSalary.toLocaleString()} {review.employee.currency}</span>
                </div>
                <span className="text-gray-300">&rarr;</span>
                <div>
                  <span className="text-gray-500">Proposed: </span>
                  <span className="font-medium text-blue-600">{review.proposedSalary.toLocaleString()} {review.employee.currency}</span>
                </div>
                <div className="ml-auto text-green-600 font-medium">
                  +{((review.proposedSalary - review.employee.currentSalary) / review.employee.currentSalary * 100).toFixed(1)}%
                </div>
              </div>
              <p className="mt-2 text-sm text-gray-600">{review.reason}</p>
            </div>
          ))}
          {filtered.length === 0 && (
            <div className="text-center py-12 text-gray-500">No reviews found for this filter.</div>
          )}
        </div>

        <div>
          {selectedReview ? (
            <div className="bg-white rounded-xl border border-gray-200 p-5 sticky top-6">
              <h3 className="font-semibold text-gray-900 mb-4">Review Details</h3>

              <dl className="space-y-3 text-sm">
                <div>
                  <dt className="text-gray-500">Employee</dt>
                  <dd className="font-medium">{selectedReview.employee.name}</dd>
                </div>
                <div>
                  <dt className="text-gray-500">Position</dt>
                  <dd>{selectedReview.employee.position}</dd>
                </div>
                <div>
                  <dt className="text-gray-500">Department</dt>
                  <dd>{selectedReview.employee.department}</dd>
                </div>
                <div>
                  <dt className="text-gray-500">Current Salary</dt>
                  <dd className="font-medium">{selectedReview.employee.currentSalary.toLocaleString()} {selectedReview.employee.currency}</dd>
                </div>
                <div>
                  <dt className="text-gray-500">Proposed Salary</dt>
                  <dd className="font-medium text-blue-600">{selectedReview.proposedSalary.toLocaleString()} {selectedReview.employee.currency}</dd>
                </div>
                <div>
                  <dt className="text-gray-500">Increase</dt>
                  <dd className="font-medium text-green-600">
                    +{(selectedReview.proposedSalary - selectedReview.employee.currentSalary).toLocaleString()} {selectedReview.employee.currency} / month
                  </dd>
                </div>
                <div>
                  <dt className="text-gray-500">Effective Date</dt>
                  <dd>{selectedReview.effectiveDate}</dd>
                </div>
                <div>
                  <dt className="text-gray-500">Submitted By</dt>
                  <dd>{selectedReview.createdBy}</dd>
                </div>
                <div>
                  <dt className="text-gray-500">Reason</dt>
                  <dd className="text-gray-700">{selectedReview.reason}</dd>
                </div>
              </dl>

              {selectedReview.comments.length > 0 && (
                <div className="mt-4 pt-4 border-t border-gray-200">
                  <h4 className="text-sm font-medium text-gray-700 mb-2">Comments</h4>
                  {selectedReview.comments.map((c) => (
                    <div key={c.id} className="bg-gray-50 rounded-lg p-3 text-sm mb-2">
                      <p className="font-medium text-gray-900">{c.author}</p>
                      <p className="text-gray-600 mt-1">{c.text}</p>
                    </div>
                  ))}
                </div>
              )}

              {(selectedReview.status === "pending" || selectedReview.status === "draft") && (
                <div className="mt-4 pt-4 border-t border-gray-200 flex gap-2">
                  <button
                    onClick={() => updateStatus(selectedReview.id, "approved")}
                    className="flex-1 bg-green-600 text-white py-2 px-4 rounded-lg text-sm font-medium hover:bg-green-700 transition-colors"
                  >
                    Approve
                  </button>
                  <button
                    onClick={() => updateStatus(selectedReview.id, "rejected")}
                    className="flex-1 bg-red-600 text-white py-2 px-4 rounded-lg text-sm font-medium hover:bg-red-700 transition-colors"
                  >
                    Reject
                  </button>
                </div>
              )}
            </div>
          ) : (
            <div className="bg-gray-50 rounded-xl border border-dashed border-gray-300 p-8 text-center text-gray-500">
              Select a review to see details
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
