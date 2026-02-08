export type TransactionType = 'income' | 'expense';

export type PaymentMethodType = 'credit' | 'debit' | 'money' | 'pix' | 'boleto' | 'transfer';

export type TransactionStatus = 'paid' | 'pending';

export interface Category {
  id: string;
  name: string;
  color: string;
  icon: string; // lucide icon name
  type: TransactionType;
}

export interface PaymentMethod {
  id: string;
  name: string;
  type: PaymentMethodType;
  // Specific fields
  pixKey?: string;
  pixReceiver?: string;
  bankName?: string;
}

export interface Transaction {
  id: string;
  description: string;
  amount: number;
  date: string; // ISO String
  type: TransactionType;
  categoryId: string;
  paymentMethodId: string;
  status: TransactionStatus;
  
  // Installment logic
  installmentTotal?: number;
  installmentCurrent?: number;
  groupId?: string; // To link installments together

  // Specific payment details stored with transaction
  boletoCode?: string;
  pixCopyPaste?: string;
}

export interface DashboardStats {
  balance: number;
  income: number;
  expense: number;
  pendingExpense: number;
}