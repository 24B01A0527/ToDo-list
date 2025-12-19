import { useState } from "react";
import { Plus, Calendar, Flag } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import type { Priority } from "@/types/task";
import { cn } from "@/lib/utils";

interface TaskInputProps {
  onAdd: (title: string, priority: Priority, dueDate: string | null) => void;
}

const TaskInput = ({ onAdd }: TaskInputProps) => {
  const [title, setTitle] = useState("");
  const [priority, setPriority] = useState<Priority>("medium");
  const [dueDate, setDueDate] = useState("");
  const [showOptions, setShowOptions] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (title.trim()) {
      onAdd(title.trim(), priority, dueDate || null);
      setTitle("");
      setPriority("medium");
      setDueDate("");
      setShowOptions(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="task-card">
      <div className="flex items-center gap-3">
        <div className="w-5 h-5 rounded-full border-2 border-dashed border-muted-foreground/30 flex-shrink-0" />
        <Input
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          onFocus={() => setShowOptions(true)}
          placeholder="Add a new task..."
          className="flex-1 border-0 shadow-none px-0 text-sm placeholder:text-muted-foreground/60 focus-visible:ring-0"
        />
        <Button type="submit" size="sm" disabled={!title.trim()}>
          <Plus className="w-4 h-4 mr-1" />
          Add
        </Button>
      </div>

      {showOptions && (
        <div className="flex flex-wrap items-center gap-3 mt-3 pt-3 border-t border-border/50 animate-slide-in">
          <Popover>
            <PopoverTrigger asChild>
              <Button
                type="button"
                variant="outline"
                size="sm"
                className={cn(
                  "gap-2",
                  priority === "high" && "border-priority-high text-priority-high",
                  priority === "medium" && "border-priority-medium text-priority-medium",
                  priority === "low" && "border-priority-low text-priority-low"
                )}
              >
                <Flag className="w-3 h-3" />
                {priority.charAt(0).toUpperCase() + priority.slice(1)}
              </Button>
            </PopoverTrigger>
            <PopoverContent className="w-36 p-1">
              <div className="space-y-1">
                {(["high", "medium", "low"] as Priority[]).map((p) => (
                  <button
                    key={p}
                    type="button"
                    onClick={() => setPriority(p)}
                    className={cn(
                      "w-full px-3 py-2 text-left text-sm rounded-md transition-colors",
                      priority === p ? "bg-accent" : "hover:bg-muted"
                    )}
                  >
                    <span
                      className={cn(
                        "capitalize",
                        p === "high" && "text-priority-high",
                        p === "medium" && "text-priority-medium",
                        p === "low" && "text-priority-low"
                      )}
                    >
                      {p}
                    </span>
                  </button>
                ))}
              </div>
            </PopoverContent>
          </Popover>

          <div className="relative">
            <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 w-3 h-3 text-muted-foreground pointer-events-none" />
            <Input
              type="date"
              value={dueDate}
              onChange={(e) => setDueDate(e.target.value)}
              className="pl-8 h-8 text-sm w-40"
            />
          </div>
        </div>
      )}
    </form>
  );
};

export default TaskInput;
