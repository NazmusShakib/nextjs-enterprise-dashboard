import { create } from "zustand";

type DemoTask = {
  id: number;
  title: string;
  done: boolean;
};

type ZustandDemoState = {
  count: number;
  tasks: DemoTask[];
  nextTaskId: number;
  increment: () => void;
  decrement: () => void;
  resetCounter: () => void;
  addTask: (title: string) => void;
  toggleTask: (id: number) => void;
  removeTask: (id: number) => void;
};

const initialTasks: DemoTask[] = [
  { id: 1, title: "Wire API call", done: false },
  { id: 2, title: "Add loading state", done: true },
];

export const useZustandDemoStore = create<ZustandDemoState>((set) => ({
  count: 0,
  tasks: initialTasks,
  nextTaskId: 3,
  increment: () => set((state) => ({ count: state.count + 1 })),
  decrement: () => set((state) => ({ count: state.count - 1 })),
  resetCounter: () => set({ count: 0 }),
  addTask: (title: string) =>
    set((state) => {
      const trimmedTitle = title.trim();

      if (!trimmedTitle) {
        return state;
      }

      return {
        tasks: [...state.tasks, { id: state.nextTaskId, title: trimmedTitle, done: false }],
        nextTaskId: state.nextTaskId + 1,
      };
    }),
  toggleTask: (id: number) =>
    set((state) => ({
      tasks: state.tasks.map((task) =>
        task.id === id ? { ...task, done: !task.done } : task
      ),
    })),
  removeTask: (id: number) =>
    set((state) => ({
      tasks: state.tasks.filter((task) => task.id !== id),
    })),
}));
