import { WorkflowStatus } from "@/types/compensation";

const statusConfig: Record<WorkflowStatus, { label: string; classes: string }> = {
  draft: { label: "Draft", classes: "bg-gray-100 text-gray-700" },
  pending: { label: "Pending", classes: "bg-yellow-100 text-yellow-800" },
  approved: { label: "Approved", classes: "bg-green-100 text-green-800" },
  rejected: { label: "Rejected", classes: "bg-red-100 text-red-800" },
};

export default function StatusBadge({ status }: { status: WorkflowStatus }) {
  const config = statusConfig[status];
  return (
    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${config.classes}`}>
      {config.label}
    </span>
  );
}
