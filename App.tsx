import React, { useEffect, useState, createContext, useContext } from 'react';
import { Layout } from './components/ui/Layout';
import { Dashboard } from './components/Dashboard';
import { TransactionList } from './components/TransactionList';
import { TransactionForm } from './components/TransactionForm';
import { CategoryManager } from './components/CategoryManager';
import { Plus } from 'lucide-react';
import * as storage from './services/storage';
import { Transaction, Category, PaymentMethod } from './types';

// Theme Context
type ThemeContextType = {
  theme: 'dark' | 'light';
  toggleTheme: () => void;
};
const ThemeContext = createContext<ThemeContextType>({ theme: 'dark', toggleTheme: () => {} });
export const useTheme = () => useContext(ThemeContext);

const App: React.FC = () => {
  // State
  const [theme, setTheme] = useState<'dark' | 'light'>('dark');
  const [currentView, setCurrentView] = useState('dashboard');
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [paymentMethods, setPaymentMethods] = useState<PaymentMethod[]>([]);
  
  // Modal State
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingTransaction, setEditingTransaction] = useState<Transaction | undefined>(undefined);

  // Initialize
  useEffect(() => {
    // Theme (Local)
    const savedTheme = storage.getTheme();
    setTheme(savedTheme);
    document.documentElement.classList.toggle('dark', savedTheme === 'dark');

    // Payment Methods (Static)
    setPaymentMethods(storage.getPaymentMethods());

    // Real-time Subscriptions (Firebase)
    const unsubscribeTransactions = storage.subscribeToTransactions((data) => {
        setTransactions(data);
    });

    const unsubscribeCategories = storage.subscribeToCategories((data) => {
        setCategories(data);
    });

    // Cleanup listeners on unmount
    return () => {
        unsubscribeTransactions();
        unsubscribeCategories();
    };
  }, []);

  const toggleTheme = () => {
    const newTheme = theme === 'dark' ? 'light' : 'dark';
    setTheme(newTheme);
    storage.saveTheme(newTheme);
    document.documentElement.classList.toggle('dark', newTheme === 'dark');
  };

  // Handlers - Updated to be async, but UI updates optimistically via subscription
  const handleSaveTransactions = async (newTransactions: Transaction[]) => {
      try {
        if (editingTransaction) {
            // Edit single
            const t = newTransactions[0];
            await storage.saveTransaction(t);
            // No need to setTransactions manually, the subscription will do it
        } else {
            // Add Batch
            await storage.saveTransactionsBatch(newTransactions);
        }
      } catch (error) {
          console.error("Error saving transaction:", error);
          alert("Erro ao salvar. Verifique se o banco de dados está configurado.");
      }
  };

  const handleDeleteTransaction = async (id: string) => {
      try {
        await storage.deleteTransaction(id);
      } catch (error) {
          console.error("Error deleting:", error);
      }
  };

  const handleToggleStatus = async (t: Transaction) => {
      const updated = { ...t, status: t.status === 'paid' ? 'pending' : 'paid' } as Transaction;
      try {
        await storage.saveTransaction(updated);
      } catch (error) {
          console.error("Error toggling status:", error);
      }
  };

  const handleSaveCategory = async (c: Category) => {
      try {
        await storage.saveCategory(c);
      } catch (error) {
        console.error("Error saving category:", error);
      }
  };

  const handleDeleteCategory = async (id: string) => {
      try {
        await storage.deleteCategory(id);
      } catch (error) {
        console.error("Error deleting category:", error);
      }
  };

  const openEdit = (t: Transaction) => {
      setEditingTransaction(t);
      setIsFormOpen(true);
  };

  const openNew = () => {
      setEditingTransaction(undefined);
      setIsFormOpen(true);
  };

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      <Layout currentView={currentView} onNavigate={setCurrentView}>
        
        {currentView === 'dashboard' && (
            <Dashboard transactions={transactions} categories={categories} />
        )}

        {currentView === 'transactions' && (
            <TransactionList 
                transactions={transactions} 
                categories={categories}
                paymentMethods={paymentMethods}
                onDelete={handleDeleteTransaction}
                onEdit={openEdit}
                onToggleStatus={handleToggleStatus}
            />
        )}

        {currentView === 'categories' && (
            <CategoryManager 
                categories={categories}
                onSave={handleSaveCategory}
                onDelete={handleDeleteCategory}
            />
        )}

        {/* Global Floating Action Button */}
        <button
            onClick={openNew}
            className="fixed bottom-8 right-8 bg-tokyo-primary hover:bg-tokyo-primary/90 text-white p-4 rounded-full shadow-lg shadow-tokyo-primary/40 transition-transform hover:scale-110 z-20"
            title="Novo Lançamento"
        >
            <Plus size={28} />
        </button>

        <TransactionForm 
            isOpen={isFormOpen}
            onClose={() => setIsFormOpen(false)}
            onSave={handleSaveTransactions}
            transactionToEdit={editingTransaction}
            categories={categories}
            paymentMethods={paymentMethods}
        />

      </Layout>
    </ThemeContext.Provider>
  );
};

export default App;