export interface Member {
  id: string;
  name: string;
  phone: string;
  createdAt: string;
}

export interface Project {
  id: string;
  name: string;
  description: string;
  createdAt: string;
}

export interface Category {
  id: string;
  name: string;
  createdAt: string;
}

export interface Expense {
  id: string;
  amount: number; // in cents
  memberId: string;
  projectId: string;
  categoryId: string;
  description: string;
  date: string; // YYYY-MM-DD
  createdAt: string;
}
