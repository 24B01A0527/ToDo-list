import { cn } from "@/lib/utils";
import type { Priority } from "@/types/task";

interface PriorityBadgeProps {
  priority: Priority;
  className?: string;
}

const priorityLabels: Record<Priority, string> = {
  high: "High",
  medium: "Medium",
  low: "Low",
};

const PriorityBadge = ({ priority, className }: PriorityBadgeProps) => {
  return (
    <span
      className={cn(
        "px-2 py-0.5 text-xs font-medium rounded-full capitalize",
        priority === "high" && "priority-high",
        priority === "medium" && "priority-medium",
        priority === "low" && "priority-low",
        className
      )}
    >
      {priorityLabels[priority]}
    </span>
  );
};

export default PriorityBadge;
