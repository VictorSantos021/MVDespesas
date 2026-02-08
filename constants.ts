import { Category, PaymentMethod } from './types';

export const INITIAL_CATEGORIES: Category[] = [
  { id: 'cat_1', name: 'Casa', color: '#7aa2f7', icon: 'Home', type: 'expense' },
  { id: 'cat_2', name: 'Aluguel', color: '#bb9af7', icon: 'Key', type: 'expense' },
  { id: 'cat_3', name: 'Alimentação', color: '#9ece6a', icon: 'Utensils', type: 'expense' },
  { id: 'cat_4', name: 'Lazer', color: '#e0af68', icon: 'PartyPopper', type: 'expense' },
  { id: 'cat_5', name: 'Transporte', color: '#7dcfff', icon: 'Car', type: 'expense' },
  { id: 'cat_6', name: 'Besteiras', color: '#f7768e', icon: 'ShoppingBag', type: 'expense' },
  { id: 'cat_7', name: 'Salário', color: '#9ece6a', icon: 'Banknote', type: 'income' },
  { id: 'cat_8', name: 'Extras', color: '#7dcfff', icon: 'PlusCircle', type: 'income' },
];

export const INITIAL_PAYMENT_METHODS: PaymentMethod[] = [
  { id: 'pm_1', name: 'Nubank (Crédito)', type: 'credit', bankName: 'Nubank' },
  { id: 'pm_2', name: 'Nubank (Débito)', type: 'debit', bankName: 'Nubank' },
  { id: 'pm_3', name: 'Dinheiro', type: 'money' },
  { id: 'pm_4', name: 'PIX Principal', type: 'pix', pixKey: 'email@exemplo.com', bankName: 'Inter' },
];

export const MONTH_NAMES = [
  'Janeiro', 'Fevereiro', 'Março', 'Abril', 'Maio', 'Junho',
  'Julho', 'Agosto', 'Setembro', 'Outubro', 'Novembro', 'Dezembro'
];