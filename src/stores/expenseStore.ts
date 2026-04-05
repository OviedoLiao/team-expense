import { create } from "zustand";
import type { Expense } from "../types";
import { getFromStorage, setToStorage, generateId } from "../utils/storage";

interface ExpenseStore {
  expenses: Expense[];
  add: (data: Omit<Expense, "id" | "createdAt">) => void;
  update: (id: string, data: Omit<Expense, "id" | "createdAt">) => void;
  remove: (id: string) => void;
}

const KEY = "team_expense_expenses";

export const useExpenseStore = create<ExpenseStore>((set) => ({
  expenses: getFromStorage<Expense[]>(KEY, []),
  add: (data) =>
    set((state) => {
      const expenses = [
        ...state.expenses,
        { ...data, id: generateId(), createdAt: new Date().toISOString() },
      ];
      setToStorage(KEY, expenses);
      return { expenses };
    }),
  update: (id, data) =>
    set((state) => {
      const expenses = state.expenses.map((e) =>
        e.id === id ? { ...e, ...data } : e,
      );
      setToStorage(KEY, expenses);
      return { expenses };
    }),
  remove: (id) =>
    set((state) => {
      const expenses = state.expenses.filter((e) => e.id !== id);
      setToStorage(KEY, expenses);
      return { expenses };
    }),
}));
