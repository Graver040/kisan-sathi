import { useState } from 'react';
import { Wallet, Plus, Trash2, TrendingUp, TrendingDown, IndianRupee, PieChart, Lock } from 'lucide-react';
import MainLayout from '@/components/layout/MainLayout';
import { useFarmer } from '@/contexts/FarmerContext';
import { SubscriptionModal } from '@/components/subscription/SubscriptionModal';
import { ExpenseEntry } from '@/types/farmer';

const EXPENSE_CATEGORIES = [
  { value: 'seeds', label: 'Seeds (बीज)', icon: '🌱' },
  { value: 'fertilizer', label: 'Fertilizer (खाद)', icon: '🧪' },
  { value: 'pesticide', label: 'Pesticide (कीटनाशक)', icon: '🐛' },
  { value: 'labor', label: 'Labor (मजदूरी)', icon: '👷' },
  { value: 'equipment', label: 'Equipment (उपकरण)', icon: '🚜' },
  { value: 'irrigation', label: 'Irrigation (सिंचाई)', icon: '💧' },
  { value: 'other', label: 'Other (अन्य)', icon: '📦' },
];

export default function ExpensesPage() {
  const { expenses, addExpense, removeExpense, cropDetails, subscriptionTier } = useFarmer();
  const [showForm, setShowForm] = useState(false);
  const [showSubscription, setShowSubscription] = useState(false);

  const isLocked = subscriptionTier === 'free';

  const [newExpense, setNewExpense] = useState({
    category: 'seeds' as ExpenseEntry['category'],
    description: '',
    amount: '',
    date: new Date().toISOString().split('T')[0],
  });

  // Calculate totals
  const totalExpenses = expenses.reduce((sum, exp) => sum + exp.amount, 0);
  const categoryTotals = EXPENSE_CATEGORIES.map(cat => ({
    ...cat,
    total: expenses.filter(e => e.category === cat.value).reduce((sum, e) => sum + e.amount, 0)
  })).filter(c => c.total > 0);

  // Estimated yield (mock data)
  const estimatedYield = cropDetails ? cropDetails.fieldSize * 25 : 0; // quintals
  const marketPrice = 2000; // per quintal
  const expectedRevenue = estimatedYield * marketPrice;
  const expectedProfit = expectedRevenue - totalExpenses;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newExpense.description || !newExpense.amount) return;

    addExpense({
      id: Date.now().toString(),
      category: newExpense.category,
      description: newExpense.description,
      amount: parseFloat(newExpense.amount),
      date: newExpense.date,
    });

    setNewExpense({
      category: 'seeds',
      description: '',
      amount: '',
      date: new Date().toISOString().split('T')[0],
    });
    setShowForm(false);
  };

  return (
    <MainLayout>
      <div className="relative h-full">
        <div className={`space-y-6 animate-fade-in ${isLocked ? 'filter blur-md pointer-events-none select-none opacity-50' : ''}`}>
          {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl md:text-3xl font-bold text-foreground">
              Expense & Yield Tracker
            </h1>
            <p className="text-muted-foreground mt-1">
              Track your farming costs and estimate profits
            </p>
          </div>
          <button 
            onClick={() => setShowForm(!showForm)}
            className="btn-primary flex items-center gap-2"
          >
            <Plus className="w-5 h-5" />
            Add Expense
          </button>
        </div>

        {/* Summary Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="stat-card border-l-4 border-l-destructive">
            <div className="flex items-center gap-3">
              <div className="icon-circle bg-destructive/10">
                <TrendingDown className="w-6 h-6 text-destructive" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Total Expenses</p>
                <p className="text-2xl font-bold text-foreground flex items-center">
                  <IndianRupee className="w-5 h-5" />
                  {totalExpenses.toLocaleString('en-IN')}
                </p>
              </div>
            </div>
          </div>
          <div className="stat-card border-l-4 border-l-primary">
            <div className="flex items-center gap-3">
              <div className="icon-circle bg-primary/10">
                <TrendingUp className="w-6 h-6 text-primary" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Expected Revenue</p>
                <p className="text-2xl font-bold text-foreground flex items-center">
                  <IndianRupee className="w-5 h-5" />
                  {expectedRevenue.toLocaleString('en-IN')}
                </p>
              </div>
            </div>
          </div>
          <div className={`stat-card border-l-4 ${expectedProfit >= 0 ? 'border-l-success' : 'border-l-destructive'}`}>
            <div className="flex items-center gap-3">
              <div className={`icon-circle ${expectedProfit >= 0 ? 'bg-success/10' : 'bg-destructive/10'}`}>
                <Wallet className={`w-6 h-6 ${expectedProfit >= 0 ? 'text-success' : 'text-destructive'}`} />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Expected Profit</p>
                <p className={`text-2xl font-bold flex items-center ${expectedProfit >= 0 ? 'text-success' : 'text-destructive'}`}>
                  <IndianRupee className="w-5 h-5" />
                  {Math.abs(expectedProfit).toLocaleString('en-IN')}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Add Expense Form */}
        {showForm && (
          <div className="card-elevated">
            <h3 className="text-lg font-semibold text-foreground mb-4">Add New Expense</h3>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-foreground mb-1.5">
                    Category
                  </label>
                  <select
                    value={newExpense.category}
                    onChange={(e) => setNewExpense({ ...newExpense, category: e.target.value as any })}
                    className="input-farm"
                  >
                    {EXPENSE_CATEGORIES.map(cat => (
                      <option key={cat.value} value={cat.value}>
                        {cat.icon} {cat.label}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-foreground mb-1.5">
                    Date
                  </label>
                  <input
                    type="date"
                    value={newExpense.date}
                    onChange={(e) => setNewExpense({ ...newExpense, date: e.target.value })}
                    className="input-farm"
                  />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-foreground mb-1.5">
                  Description
                </label>
                <input
                  type="text"
                  placeholder="e.g., Urea fertilizer 50kg bag"
                  value={newExpense.description}
                  onChange={(e) => setNewExpense({ ...newExpense, description: e.target.value })}
                  className="input-farm"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-foreground mb-1.5">
                  Amount (₹)
                </label>
                <input
                  type="number"
                  placeholder="Enter amount"
                  value={newExpense.amount}
                  onChange={(e) => setNewExpense({ ...newExpense, amount: e.target.value })}
                  className="input-farm"
                />
              </div>
              <div className="flex gap-3">
                <button type="submit" className="btn-primary">
                  Add Expense
                </button>
                <button 
                  type="button" 
                  onClick={() => setShowForm(false)}
                  className="px-6 py-3 rounded-lg border border-border text-foreground font-medium hover:bg-muted"
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Category Breakdown */}
          <div className="card-elevated">
            <div className="flex items-center gap-2 mb-4">
              <PieChart className="w-5 h-5 text-primary" />
              <h3 className="text-lg font-semibold text-foreground">Category Breakdown</h3>
            </div>
            <div className="space-y-3">
              {categoryTotals.length > 0 ? (
                categoryTotals.map(cat => (
                  <div key={cat.value} className="flex items-center justify-between p-3 bg-muted/50 rounded-lg">
                    <div className="flex items-center gap-2">
                      <span>{cat.icon}</span>
                      <span className="text-sm font-medium text-foreground">{cat.label.split(' ')[0]}</span>
                    </div>
                    <span className="font-semibold text-foreground">₹{cat.total.toLocaleString('en-IN')}</span>
                  </div>
                ))
              ) : (
                <p className="text-sm text-muted-foreground text-center py-4">
                  No expenses recorded yet
                </p>
              )}
            </div>
          </div>

          {/* Recent Expenses */}
          <div className="lg:col-span-2 card-elevated">
            <h3 className="text-lg font-semibold text-foreground mb-4">Recent Expenses</h3>
            {expenses.length > 0 ? (
              <div className="space-y-2">
                {expenses.slice().reverse().map(expense => {
                  const category = EXPENSE_CATEGORIES.find(c => c.value === expense.category);
                  return (
                    <div key={expense.id} className="flex items-center justify-between p-4 bg-muted/30 rounded-lg">
                      <div className="flex items-center gap-3">
                        <span className="text-2xl">{category?.icon}</span>
                        <div>
                          <p className="font-medium text-foreground">{expense.description}</p>
                          <p className="text-sm text-muted-foreground">
                            {new Date(expense.date).toLocaleDateString('en-IN', { 
                              day: 'numeric', 
                              month: 'short' 
                            })} • {category?.label.split(' ')[0]}
                          </p>
                        </div>
                      </div>
                      <div className="flex items-center gap-4">
                        <span className="font-semibold text-foreground">₹{expense.amount.toLocaleString('en-IN')}</span>
                        <button 
                          onClick={() => removeExpense(expense.id)}
                          className="p-2 text-muted-foreground hover:text-destructive transition-colors"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            ) : (
              <div className="text-center py-8">
                <Wallet className="w-12 h-12 mx-auto text-muted-foreground mb-3" />
                <p className="text-muted-foreground">No expenses recorded yet</p>
                <p className="text-sm text-muted-foreground">Click "Add Expense" to start tracking</p>
              </div>
            )}
          </div>
        </div>

        {/* Yield Estimation */}
        <div className="card-elevated">
          <h3 className="text-lg font-semibold text-foreground mb-4">Yield & Profit Estimation</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="p-4 bg-primary/5 rounded-lg">
              <p className="text-sm text-muted-foreground">Field Size</p>
              <p className="text-xl font-bold text-foreground">
                {cropDetails?.fieldSize || 0} {cropDetails?.fieldUnit || 'acre'}
              </p>
            </div>
            <div className="p-4 bg-primary/5 rounded-lg">
              <p className="text-sm text-muted-foreground">Expected Yield</p>
              <p className="text-xl font-bold text-foreground">{estimatedYield} quintals</p>
            </div>
            <div className="p-4 bg-primary/5 rounded-lg">
              <p className="text-sm text-muted-foreground">Market Price</p>
              <p className="text-xl font-bold text-foreground">₹{marketPrice}/quintal</p>
            </div>
            <div className="p-4 bg-accent/10 rounded-lg">
              <p className="text-sm text-muted-foreground">Profit Margin</p>
              <p className={`text-xl font-bold ${expectedProfit >= 0 ? 'text-success' : 'text-destructive'}`}>
                {((expectedProfit / expectedRevenue) * 100).toFixed(1)}%
              </p>
            </div>
          </div>
        </div>
      </div>
      </div>

      {isLocked && (
        <div className="absolute inset-0 z-10 flex flex-col items-center justify-center p-6 text-center">
          <div className="bg-background/95 p-8 rounded-2xl shadow-2xl max-w-md border border-border backdrop-blur-sm">
            <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
              <Lock className="w-8 h-8 text-primary" />
            </div>
            <h2 className="text-2xl font-bold text-foreground mb-3">Premium Feature</h2>
            <p className="text-muted-foreground mb-6">
              Track your farming expenses, calculate precise yields, and forecast your profits with our advanced tracker. Upgrade to premium to unlock this feature.
            </p>
            <button 
              onClick={() => setShowSubscription(true)}
              className="btn-primary w-full py-3 text-lg shadow-lg"
            >
              Unlock Premium
            </button>
          </div>
        </div>
      )}

      <SubscriptionModal 
        isOpen={showSubscription} 
        onClose={() => setShowSubscription(false)} 
      />
    </MainLayout>
  );
}
