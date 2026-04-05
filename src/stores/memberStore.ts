import { create } from "zustand";
import type { Member } from "../types";
import { getFromStorage, setToStorage, generateId } from "../utils/storage";

interface MemberStore {
  members: Member[];
  add: (name: string, phone: string) => void;
  update: (id: string, name: string, phone: string) => void;
  remove: (id: string) => void;
}

const KEY = "team_expense_members";

export const useMemberStore = create<MemberStore>((set) => ({
  members: getFromStorage<Member[]>(KEY, []),
  add: (name, phone) =>
    set((state) => {
      const members = [
        ...state.members,
        { id: generateId(), name, phone, createdAt: new Date().toISOString() },
      ];
      setToStorage(KEY, members);
      return { members };
    }),
  update: (id, name, phone) =>
    set((state) => {
      const members = state.members.map((m) =>
        m.id === id ? { ...m, name, phone } : m,
      );
      setToStorage(KEY, members);
      return { members };
    }),
  remove: (id) =>
    set((state) => {
      const members = state.members.filter((m) => m.id !== id);
      setToStorage(KEY, members);
      return { members };
    }),
}));
