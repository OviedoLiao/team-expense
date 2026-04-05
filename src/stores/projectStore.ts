import { create } from "zustand";
import type { Project } from "../types";
import { getFromStorage, setToStorage, generateId } from "../utils/storage";

interface ProjectStore {
  projects: Project[];
  add: (name: string, description: string) => void;
  update: (id: string, name: string, description: string) => void;
  remove: (id: string) => void;
}

const KEY = "team_expense_projects";

export const useProjectStore = create<ProjectStore>((set) => ({
  projects: getFromStorage<Project[]>(KEY, []),
  add: (name, description) =>
    set((state) => {
      const projects = [
        ...state.projects,
        { id: generateId(), name, description, createdAt: new Date().toISOString() },
      ];
      setToStorage(KEY, projects);
      return { projects };
    }),
  update: (id, name, description) =>
    set((state) => {
      const projects = state.projects.map((p) =>
        p.id === id ? { ...p, name, description } : p,
      );
      setToStorage(KEY, projects);
      return { projects };
    }),
  remove: (id) =>
    set((state) => {
      const projects = state.projects.filter((p) => p.id !== id);
      setToStorage(KEY, projects);
      return { projects };
    }),
}));
