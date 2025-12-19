import { useMemo, useState } from "react";
import { CheckCircle2 } from "lucide-react";
import { useLocalStorage } from "@/hooks/useLocalStorage";
import type { Task, Priority, FilterType } from "@/types/task";
import TaskInput from "@/components/TaskInput";
import TaskList from "@/components/TaskList";
import FilterBar from "@/components/FilterBar";
import SearchBar from "@/components/SearchBar";

const Index = () => {
  const [tasks, setTasks] = useLocalStorage<Task[]>("todo-tasks", []);
  const [filter, setFilter] = useState<FilterType>("all");
  const [search, setSearch] = useState("");

  const addTask = (title: string, priority: Priority, dueDate: string | null) => {
    const newTask: Task = {
      id: crypto.randomUUID(),
      title,
      completed: false,
      priority,
      dueDate,
      createdAt: new Date().toISOString(),
    };
    setTasks((prev) => [newTask, ...prev]);
  };

  const toggleTask = (id: string) => {
    setTasks((prev) =>
      prev.map((task) =>
        task.id === id ? { ...task, completed: !task.completed } : task
      )
    );
  };

  const deleteTask = (id: string) => {
    setTasks((prev) => prev.filter((task) => task.id !== id));
  };

  const editTask = (id: string, updates: Partial<Task>) => {
    setTasks((prev) =>
      prev.map((task) => (task.id === id ? { ...task, ...updates } : task))
    );
  };

  const filteredTasks = useMemo(() => {
    return tasks
      .filter((task) => {
        if (filter === "active") return !task.completed;
        if (filter === "completed") return task.completed;
        return true;
      })
      .filter((task) =>
        task.title.toLowerCase().includes(search.toLowerCase())
      );
  }, [tasks, filter, search]);

  const counts = useMemo(
    () => ({
      all: tasks.length,
      active: tasks.filter((t) => !t.completed).length,
      completed: tasks.filter((t) => t.completed).length,
    }),
    [tasks]
  );

  const completionRate = tasks.length
    ? Math.round((counts.completed / tasks.length) * 100)
    : 0;

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-10 bg-background/80 backdrop-blur-md border-b border-border/50">
        <div className="container max-w-2xl py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-primary flex items-center justify-center">
                <CheckCircle2 className="w-6 h-6 text-primary-foreground" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-foreground">TaskFlow</h1>
                <p className="text-xs text-muted-foreground">
                  {counts.active} tasks remaining
                </p>
              </div>
            </div>

            {tasks.length > 0 && (
              <div className="flex items-center gap-2">
                <div className="text-right">
                  <p className="text-2xl font-bold text-primary">{completionRate}%</p>
                  <p className="text-xs text-muted-foreground">complete</p>
                </div>
                <div className="w-12 h-12 relative">
                  <svg className="w-12 h-12 -rotate-90">
                    <circle
                      cx="24"
                      cy="24"
                      r="20"
                      strokeWidth="4"
                      fill="none"
                      className="stroke-muted"
                    />
                    <circle
                      cx="24"
                      cy="24"
                      r="20"
                      strokeWidth="4"
                      fill="none"
                      strokeLinecap="round"
                      className="stroke-primary transition-all duration-500"
                      strokeDasharray={`${completionRate * 1.257} 125.7`}
                    />
                  </svg>
                </div>
              </div>
            )}
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container max-w-2xl py-6 space-y-6">
        {/* Task Input */}
        <TaskInput onAdd={addTask} />

        {/* Filters & Search */}
        {tasks.length > 0 && (
          <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between">
            <FilterBar filter={filter} onFilterChange={setFilter} counts={counts} />
            <div className="w-full sm:w-64">
              <SearchBar value={search} onChange={setSearch} />
            </div>
          </div>
        )}

        {/* Task List */}
        <TaskList
          tasks={filteredTasks}
          onToggle={toggleTask}
          onDelete={deleteTask}
          onEdit={editTask}
        />

        {/* Footer */}
        {tasks.length > 0 && counts.completed > 0 && (
          <div className="text-center pt-4 border-t border-border/50">
            <button
              onClick={() => setTasks((prev) => prev.filter((t) => !t.completed))}
              className="text-sm text-muted-foreground hover:text-destructive transition-colors"
            >
              Clear {counts.completed} completed task{counts.completed !== 1 && "s"}
            </button>
          </div>
        )}
      </main>
    </div>
  );
};

export default Index;
