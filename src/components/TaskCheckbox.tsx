import { Check } from "lucide-react";
import { cn } from "@/lib/utils";

interface TaskCheckboxProps {
  checked: boolean;
  onChange: () => void;
}

const TaskCheckbox = ({ checked, onChange }: TaskCheckboxProps) => {
  return (
    <button
      onClick={onChange}
      className={cn(
        "checkbox-custom flex-shrink-0",
        checked && "checked"
      )}
      aria-label={checked ? "Mark as incomplete" : "Mark as complete"}
    >
      {checked && (
        <Check className="w-3 h-3 text-primary-foreground animate-checkmark" />
      )}
    </button>
  );
};

export default TaskCheckbox;
