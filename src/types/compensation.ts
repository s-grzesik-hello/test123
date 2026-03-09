export type WorkflowStatus = "draft" | "pending" | "approved" | "rejected";

export interface Employee {
  id: string;
  name: string;
  position: string;
  department: string;
  currentSalary: number;
  currency: string;
  manager: string;
}

export interface SalaryReview {
  id: string;
  employee: Employee;
  proposedSalary: number;
  reason: string;
  effectiveDate: string;
  status: WorkflowStatus;
  createdAt: string;
  createdBy: string;
  approvedBy?: string;
  comments: Comment[];
}

export interface MBOGoal {
  id: string;
  title: string;
  description: string;
  weight: number; // percentage
  targetValue: string;
  currentValue: string;
  score?: number; // 0-100
}

export interface MBOReview {
  id: string;
  employee: Employee;
  period: string;
  goals: MBOGoal[];
  overallScore?: number;
  bonusPercentage?: number;
  bonusAmount?: number;
  status: WorkflowStatus;
  createdAt: string;
  createdBy: string;
  approvedBy?: string;
  comments: Comment[];
}

export interface Comment {
  id: string;
  author: string;
  text: string;
  createdAt: string;
}
