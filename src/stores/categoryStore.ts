import { create } from "zustand";
import type { Category } from "../types";
import { getFromStorage, setToStorage, generateId } from "../utils/storage";

interface CategoryStore {
  categories: Category[];
  add: (name: string) => void;
  update: (id: string, name: string) => void;
  remove: (id: string) => void;
}

const KEY = "team_expense_categories";

export const useCategoryStore = create<CategoryStore>((set) => ({
  categories: getFromStorage<Category[]>(KEY, []),
  add: (name) =>
    set((state) => {
      const categories = [
        ...state.categories,
        { id: generateId(), name, createdAt: new Date().toISOString() },
      ];
      setToStorage(KEY, categories);
      return { categories };
    }),
  update: (id, name) =>
    set((state) => {
      const categories = state.categories.map((c) =>
        c.id === id ? { ...c, name } : c,
      );
      setToStorage(KEY, categories);
      return { categories };
    }),
  remove: (id) =>
    set((state) => {
      const categories = state.categories.filter((c) => c.id !== id);
      setToStorage(KEY, categories);
      return { categories };
    }),
}));
