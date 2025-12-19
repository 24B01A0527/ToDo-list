export type Priority = "high" | "medium" | "low";

export interface Task {
  id: string;
  title: string;
  completed: boolean;
  priority: Priority;
  dueDate: string | null;
  createdAt: string;
}

export type FilterType = "all" | "active" | "completed";
