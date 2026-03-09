"use client";

import { useState } from "react";
import StatusBadge from "@/components/StatusBadge";
import { mboReviews as initialReviews } from "@/data/mockData";
import { MBOReview, WorkflowStatus } from "@/types/compensation";

export default function MBOPage() {
  const [reviews, setReviews] = useState<MBOReview[]>(initialReviews);
  const [selectedReview, setSelectedReview] = useState<MBOReview | null>(null);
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
          <h1 className="text-2xl font-bold text-gray-900">MBO Reviews</h1>
          <p className="text-gray-500 mt-1">Management by Objectives - performance & bonus reviews</p>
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
                    {review.employee.position} &middot; {review.period}
                  </p>
                </div>
                <StatusBadge status={review.status} />
              </div>
              <div className="mt-3 flex items-center gap-6 text-sm">
                <div>
                  <span className="text-gray-500">Goals: </span>
                  <span className="font-medium">{review.goals.length}</span>
                </div>
                {review.overallScore !== undefined && (
                  <div>
                    <span className="text-gray-500">Score: </span>
                    <span className={`font-medium ${review.overallScore >= 80 ? "text-green-600" : review.overallScore >= 60 ? "text-yellow-600" : "text-red-600"}`}>
                      {review.overallScore}%
                    </span>
                  </div>
                )}
                {review.bonusAmount !== undefined && (
                  <div>
                    <span className="text-gray-500">Bonus: </span>
                    <span className="font-medium text-blue-600">{review.bonusAmount.toLocaleString()} PLN</span>
                  </div>
                )}
              </div>
            </div>
          ))}
          {filtered.length === 0 && (
            <div className="text-center py-12 text-gray-500">No MBO reviews found for this filter.</div>
          )}
        </div>

        <div>
          {selectedReview ? (
            <div className="bg-white rounded-xl border border-gray-200 p-5 sticky top-6">
              <h3 className="font-semibold text-gray-900 mb-4">MBO Details</h3>

              <dl className="space-y-3 text-sm mb-4">
                <div>
                  <dt className="text-gray-500">Employee</dt>
                  <dd className="font-medium">{selectedReview.employee.name}</dd>
                </div>
                <div>
                  <dt className="text-gray-500">Period</dt>
                  <dd>{selectedReview.period}</dd>
                </div>
                {selectedReview.overallScore !== undefined && (
                  <div>
                    <dt className="text-gray-500">Overall Score</dt>
                    <dd className="text-2xl font-bold text-green-600">{selectedReview.overallScore}%</dd>
                  </div>
                )}
                {selectedReview.bonusPercentage !== undefined && (
                  <div>
                    <dt className="text-gray-500">Bonus</dt>
                    <dd className="font-medium">{selectedReview.bonusPercentage}% = {selectedReview.bonusAmount?.toLocaleString()} PLN</dd>
                  </div>
                )}
              </dl>

              <h4 className="text-sm font-medium text-gray-700 mb-3">Goals</h4>
              <div className="space-y-3">
                {selectedReview.goals.map((goal) => (
                  <div key={goal.id} className="bg-gray-50 rounded-lg p-3">
                    <div className="flex items-start justify-between">
                      <div>
                        <p className="text-sm font-medium text-gray-900">{goal.title}</p>
                        <p className="text-xs text-gray-500 mt-0.5">{goal.description}</p>
                      </div>
                      <span className="text-xs bg-blue-100 text-blue-700 px-2 py-0.5 rounded-full font-medium">
                        {goal.weight}%
                      </span>
                    </div>
                    <div className="mt-2 flex items-center gap-4 text-xs">
                      <div>
                        <span className="text-gray-500">Target: </span>
                        <span>{goal.targetValue}</span>
                      </div>
                      <div>
                        <span className="text-gray-500">Current: </span>
                        <span>{goal.currentValue}</span>
                      </div>
                    </div>
                    {goal.score !== undefined && (
                      <div className="mt-2">
                        <div className="flex items-center justify-between text-xs mb-1">
                          <span className="text-gray-500">Score</span>
                          <span className="font-medium">{goal.score}%</span>
                        </div>
                        <div className="w-full bg-gray-200 rounded-full h-1.5">
                          <div
                            className={`h-1.5 rounded-full ${goal.score >= 80 ? "bg-green-500" : goal.score >= 60 ? "bg-yellow-500" : "bg-red-500"}`}
                            style={{ width: `${goal.score}%` }}
                          />
                        </div>
                      </div>
                    )}
                  </div>
                ))}
              </div>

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
