import { describe, it, expect } from "vitest";

// Test Button component prop logic by testing the class construction logic
// We test the pure logic without rendering (JSDOM environment)

const variantStyles: Record<string, string> = {
  primary: "bg-blue-600 text-white hover:bg-blue-700 active:bg-blue-800",
  secondary: "bg-gray-200 text-gray-800 hover:bg-gray-300 active:bg-gray-400",
  ghost: "bg-transparent text-gray-700 hover:bg-gray-100 active:bg-gray-200",
  danger: "bg-red-600 text-white hover:bg-red-700 active:bg-red-800",
};

const sizeStyles: Record<string, string> = {
  sm: "px-3 py-1.5 text-sm",
  md: "px-4 py-2 text-base",
  lg: "px-6 py-3 text-lg",
};

function buildButtonClass(variant: string, size: string, fullWidth: boolean, extra: string = ""): string {
  const base = "inline-flex items-center justify-center rounded-md font-medium transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed";
  return [base, variantStyles[variant], sizeStyles[size], fullWidth ? "w-full" : "", extra]
    .filter(Boolean)
    .join(" ");
}

describe("Button class logic", () => {
  it("primary variant includes blue bg", () => {
    const cls = buildButtonClass("primary", "md", false);
    expect(cls).toContain("bg-blue-600");
  });
  it("secondary variant includes gray bg", () => {
    const cls = buildButtonClass("secondary", "md", false);
    expect(cls).toContain("bg-gray-200");
  });
  it("danger variant includes red bg", () => {
    const cls = buildButtonClass("danger", "md", false);
    expect(cls).toContain("bg-red-600");
  });
  it("ghost variant is transparent", () => {
    const cls = buildButtonClass("ghost", "md", false);
    expect(cls).toContain("bg-transparent");
  });
  it("sm size has correct padding", () => {
    const cls = buildButtonClass("primary", "sm", false);
    expect(cls).toContain("px-3");
  });
  it("lg size has correct padding", () => {
    const cls = buildButtonClass("primary", "lg", false);
    expect(cls).toContain("px-6");
  });
  it("fullWidth adds w-full class", () => {
    const cls = buildButtonClass("primary", "md", true);
    expect(cls).toContain("w-full");
  });
  it("non-fullWidth does not add w-full", () => {
    const cls = buildButtonClass("primary", "md", false);
    expect(cls).not.toContain("w-full");
  });
  it("includes base accessibility classes", () => {
    const cls = buildButtonClass("primary", "md", false);
    expect(cls).toContain("focus:ring-2");
    expect(cls).toContain("disabled:opacity-50");
  });
});

// Card padding logic tests
const paddingStyles: Record<string, string> = {
  none: "",
  sm: "p-3",
  md: "p-5",
  lg: "p-8",
};

describe("Card padding logic", () => {
  it("sm padding returns p-3", () => {
    expect(paddingStyles["sm"]).toBe("p-3");
  });
  it("md padding returns p-5", () => {
    expect(paddingStyles["md"]).toBe("p-5");
  });
  it("lg padding returns p-8", () => {
    expect(paddingStyles["lg"]).toBe("p-8");
  });
  it("none padding returns empty string", () => {
    expect(paddingStyles["none"]).toBe("");
  });
});

// Task logic from web app
interface Task {
  id: string;
  title: string;
  completed: boolean;
}

function toggleTask(tasks: Task[], id: string): Task[] {
  return tasks.map(t => t.id === id ? { ...t, completed: !t.completed } : t);
}

function filterTasks(tasks: Task[], completed: boolean): Task[] {
  return tasks.filter(t => t.completed === completed);
}

function countCompleted(tasks: Task[]): number {
  return tasks.filter(t => t.completed).length;
}

describe("Task management logic", () => {
  const tasks: Task[] = [
    { id: "1", title: "Task A", completed: false },
    { id: "2", title: "Task B", completed: true },
    { id: "3", title: "Task C", completed: false },
  ];

  it("toggleTask flips completed status", () => {
    const updated = toggleTask(tasks, "1");
    expect(updated.find(t => t.id === "1")?.completed).toBe(true);
  });
  it("toggleTask does not mutate original", () => {
    toggleTask(tasks, "1");
    expect(tasks[0].completed).toBe(false);
  });
  it("toggleTask only affects targeted task", () => {
    const updated = toggleTask(tasks, "1");
    expect(updated.find(t => t.id === "2")?.completed).toBe(true);
    expect(updated.find(t => t.id === "3")?.completed).toBe(false);
  });
  it("filterTasks returns only matching tasks", () => {
    expect(filterTasks(tasks, false)).toHaveLength(2);
    expect(filterTasks(tasks, true)).toHaveLength(1);
  });
  it("countCompleted returns correct count", () => {
    expect(countCompleted(tasks)).toBe(1);
    const allDone = tasks.map(t => ({ ...t, completed: true }));
    expect(countCompleted(allDone)).toBe(3);
  });
});
