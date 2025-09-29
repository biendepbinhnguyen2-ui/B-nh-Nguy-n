
export type View = 'dashboard' | 'savings' | 'loans' | 'transactions';

export enum TransactionType {
  INCOME = 'income',
  EXPENSE = 'expense',
}

export interface Transaction {
  id: string;
  date: string;
  description: string;
  amount: number;
  type: TransactionType;
  category: string;
}

export enum LoanType {
  LENT = 'lent',
  BORROWED = 'borrowed',
}

export interface Loan {
  id: string;
  person: string;
  totalAmount: number;
  paidAmount: number;
  interestRate: number;
  startDate: string;
  dueDate: string;
  type: LoanType;
}

export interface SavingAccount {
  id: string;
  name: string;
  currentAmount: number;
  goalAmount: number;
  targetDate: string;
}

export type Action =
  | { type: 'ADD_TRANSACTION'; payload: Transaction }
  | { type: 'ADD_LOAN'; payload: Loan }
  | { type: 'ADD_SAVING'; payload: SavingAccount }
  | { type: 'UPDATE_LOAN'; payload: Loan }
  | { type: 'UPDATE_SAVING'; payload: SavingAccount };

export interface AppState {
  transactions: Transaction[];
  loans: Loan[];
  savings: SavingAccount[];
}
