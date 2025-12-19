import { cn } from "@/lib/utils";
import type { FilterType } from "@/types/task";

interface FilterBarProps {
  filter: FilterType;
  onFilterChange: (filter: FilterType) => void;
  counts: {
    all: number;
    active: number;
    completed: number;
  };
}

const FilterBar = ({ filter, onFilterChange, counts }: FilterBarProps) => {
  const filters: { value: FilterType; label: string }[] = [
    { value: "all", label: "All" },
    { value: "active", label: "Active" },
    { value: "completed", label: "Completed" },
  ];

  return (
    <div className="flex items-center gap-1 p-1 bg-muted rounded-lg">
      {filters.map((f) => (
        <button
          key={f.value}
          onClick={() => onFilterChange(f.value)}
          className={cn(
            "flex items-center gap-2 px-4 py-2 text-sm font-medium rounded-md transition-all duration-200",
            filter === f.value
              ? "bg-card text-foreground shadow-sm"
              : "text-muted-foreground hover:text-foreground"
          )}
        >
          {f.label}
          <span
            className={cn(
              "text-xs px-1.5 py-0.5 rounded-full",
              filter === f.value
                ? "bg-primary/10 text-primary"
                : "bg-muted-foreground/10"
            )}
          >
            {counts[f.value]}
          </span>
        </button>
      ))}
    </div>
  );
};

export default FilterBar;
