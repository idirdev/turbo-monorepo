import React, { useState, useCallback } from "react";
import { Button, Card } from "@idirdev/ui";

interface Task {
  id: string;
  title: string;
  completed: boolean;
  createdAt: Date;
}

/**
 * Sample web application demonstrating consumption of shared UI components
 * from the @idirdev/ui package inside a Turborepo monorepo.
 */
export default function App() {
  const [tasks, setTasks] = useState<Task[]>([
    { id: "1", title: "Set up Turborepo", completed: true, createdAt: new Date() },
    { id: "2", title: "Build shared UI library", completed: true, createdAt: new Date() },
    { id: "3", title: "Create web app", completed: false, createdAt: new Date() },
  ]);
  const [newTaskTitle, setNewTaskTitle] = useState("");
  const [loading, setLoading] = useState(false);

  const addTask = useCallback(() => {
    if (!newTaskTitle.trim()) {
      return;
    }

    setLoading(true);

    // Simulate async operation
    setTimeout(() => {
      const task: Task = {
        id: Date.now().toString(),
        title: newTaskTitle.trim(),
        completed: false,
        createdAt: new Date(),
      };
      setTasks((prev) => [...prev, task]);
      setNewTaskTitle("");
      setLoading(false);
    }, 300);
  }, [newTaskTitle]);

  const toggleTask = useCallback((id: string) => {
    setTasks((prev) =>
      prev.map((t) => (t.id === id ? { ...t, completed: !t.completed } : t))
    );
  }, []);

  const deleteTask = useCallback((id: string) => {
    setTasks((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const completedCount = tasks.filter((t) => t.completed).length;

  return (
    <div className="mx-auto max-w-2xl p-8">
      <h1 className="mb-6 text-3xl font-bold text-gray-900">
        Turbo Monorepo Demo
      </h1>

      <Card
        title="Task Manager"
        description={`${completedCount} of ${tasks.length} tasks completed`}
        padding="md"
        footer={
          <div className="flex items-center gap-2">
            <input
              type="text"
              value={newTaskTitle}
              onChange={(e) => setNewTaskTitle(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && addTask()}
              placeholder="Add a new task..."
              className="flex-1 rounded-md border border-gray-300 px-3 py-2 text-sm"
            />
            <Button
              variant="primary"
              size="sm"
              loading={loading}
              onClick={addTask}
              disabled={!newTaskTitle.trim()}
            >
              Add
            </Button>
          </div>
        }
      >
        <ul className="divide-y divide-gray-100">
          {tasks.map((task) => (
            <li key={task.id} className="flex items-center justify-between py-3">
              <label className="flex items-center gap-3 cursor-pointer">
                <input
                  type="checkbox"
                  checked={task.completed}
                  onChange={() => toggleTask(task.id)}
                  className="h-4 w-4 rounded border-gray-300"
                />
                <span
                  className={
                    task.completed
                      ? "text-gray-400 line-through"
                      : "text-gray-700"
                  }
                >
                  {task.title}
                </span>
              </label>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => deleteTask(task.id)}
              >
                Remove
              </Button>
            </li>
          ))}
          {tasks.length === 0 && (
            <li className="py-6 text-center text-gray-400">
              No tasks yet. Add one below!
            </li>
          )}
        </ul>
      </Card>
    </div>
  );
}
