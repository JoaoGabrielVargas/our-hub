export type TransactionType = "income" | "expense";
export type TransactionStatus = "paid" | "pending";
export type TransactionCategory =
  | "salary"
  | "housing"
  | "food"
  | "transport"
  | "entertainment"
  | "health"
  | "education"
  | "shopping"
  | "other";

export type Transaction = {
  id: string;
  description: string;
  type: TransactionType;
  amount: number;
  category: TransactionCategory;
  date: string;
  status: TransactionStatus;
};

export const TRANSACTION_CATEGORIES = {
  salary: "Salário",
  housing: "Moradia",
  food: "Alimentação",
  transport: "Transporte",
  entertainment: "Entretenimento",
  health: "Saúde",
  shopping: "Compras",
  education: "Educação",
  other: "Outros",
} as const;