import { useMemo } from 'react';
import { TrendingUp, TrendingDown, DollarSign, Calendar, PieChart } from 'lucide-react';
import type { Database } from '../lib/database.types';

type Expense = Database['public']['Tables']['expenses']['Row'];

const CURRENCIES = [
  { code: 'NGN', symbol: '₦' },
  { code: 'USD', symbol: '$' },
  { code: 'EUR', symbol: '€' },
  { code: 'GBP', symbol: '£' },
];

interface DashboardProps {
  expenses: Expense[];
}

export default function Dashboard({ expenses }: DashboardProps) {
  const analytics = useMemo(() => {
    const byCurrency: Record<string, number> = {};
    const byCategory: Record<string, number> = {};
    const byMonth: Record<string, number> = {};

    expenses.forEach((expense) => {
      byCurrency[expense.currency] = (byCurrency[expense.currency] || 0) + expense.amount;
      byCategory[expense.category] = (byCategory[expense.category] || 0) + expense.amount;

      const month = new Date(expense.date).toLocaleDateString('en-US', {
        month: 'short',
        year: 'numeric',
      });
      byMonth[month] = (byMonth[month] || 0) + expense.amount;
    });

    const thisMonth = new Date().toLocaleDateString('en-US', {
      month: 'short',
      year: 'numeric',
    });
    const lastMonth = new Date(new Date().setMonth(new Date().getMonth() - 1)).toLocaleDateString(
      'en-US',
      { month: 'short', year: 'numeric' }
    );

    const thisMonthTotal = byMonth[thisMonth] || 0;
    const lastMonthTotal = byMonth[lastMonth] || 0;
    const monthlyChange =
      lastMonthTotal > 0 ? ((thisMonthTotal - lastMonthTotal) / lastMonthTotal) * 100 : 0;

    return {
      byCurrency,
      byCategory,
      byMonth,
      thisMonthTotal,
      lastMonthTotal,
      monthlyChange,
      totalExpenses: expenses.length,
    };
  }, [expenses]);

  const getCurrencySymbol = (code: string) => {
    return CURRENCIES.find((c) => c.code === code)?.symbol || code;
  };

  const getCategoryColor = (index: number) => {
    const colors = [
      'bg-emerald-100 text-emerald-800',
      'bg-blue-100 text-blue-800',
      'bg-amber-100 text-amber-800',
      'bg-rose-100 text-rose-800',
      'bg-violet-100 text-violet-800',
      'bg-cyan-100 text-cyan-800',
      'bg-orange-100 text-orange-800',
      'bg-teal-100 text-teal-800',
      'bg-pink-100 text-pink-800',
    ];
    return colors[index % colors.length];
  };

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-5">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Total Expenses</p>
              <p className="text-2xl font-bold text-gray-900 mt-1">{analytics.totalExpenses}</p>
            </div>
            <div className="bg-emerald-100 p-3 rounded-lg">
              <DollarSign className="w-6 h-6 text-emerald-600" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-5">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">This Month</p>
              <p className="text-2xl font-bold text-gray-900 mt-1">
                {Object.keys(analytics.byCurrency).length > 0
                  ? `${getCurrencySymbol(Object.keys(analytics.byCurrency)[0])} ${analytics.thisMonthTotal.toLocaleString('en-US', { minimumFractionDigits: 2 })}`
                  : '₦0.00'}
              </p>
            </div>
            <div className="bg-blue-100 p-3 rounded-lg">
              <Calendar className="w-6 h-6 text-blue-600" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-5">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Monthly Change</p>
              <p className="text-2xl font-bold text-gray-900 mt-1">
                {analytics.monthlyChange > 0 ? '+' : ''}
                {analytics.monthlyChange.toFixed(1)}%
              </p>
            </div>
            <div
              className={`p-3 rounded-lg ${analytics.monthlyChange >= 0 ? 'bg-red-100' : 'bg-green-100'}`}
            >
              {analytics.monthlyChange >= 0 ? (
                <TrendingUp className="w-6 h-6 text-red-600" />
              ) : (
                <TrendingDown className="w-6 h-6 text-green-600" />
              )}
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-5">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Categories</p>
              <p className="text-2xl font-bold text-gray-900 mt-1">
                {Object.keys(analytics.byCategory).length}
              </p>
            </div>
            <div className="bg-amber-100 p-3 rounded-lg">
              <PieChart className="w-6 h-6 text-amber-600" />
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Spending by Currency</h3>
          {Object.keys(analytics.byCurrency).length === 0 ? (
            <p className="text-gray-500 text-center py-8">No expenses yet</p>
          ) : (
            <div className="space-y-3">
              {Object.entries(analytics.byCurrency)
                .sort(([, a], [, b]) => b - a)
                .map(([currency, amount]) => {
                  const total = Object.values(analytics.byCurrency).reduce(
                    (sum, val) => sum + val,
                    0
                  );
                  const percentage = (amount / total) * 100;

                  return (
                    <div key={currency}>
                      <div className="flex items-center justify-between mb-1">
                        <span className="text-sm font-medium text-gray-700">{currency}</span>
                        <span className="text-sm font-semibold text-gray-900">
                          {getCurrencySymbol(currency)}{' '}
                          {amount.toLocaleString('en-US', {
                            minimumFractionDigits: 2,
                            maximumFractionDigits: 2,
                          })}
                        </span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-2">
                        <div
                          className="bg-emerald-600 h-2 rounded-full transition-all duration-300"
                          style={{ width: `${percentage}%` }}
                        />
                      </div>
                    </div>
                  );
                })}
            </div>
          )}
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Top Categories</h3>
          {Object.keys(analytics.byCategory).length === 0 ? (
            <p className="text-gray-500 text-center py-8">No expenses yet</p>
          ) : (
            <div className="space-y-3">
              {Object.entries(analytics.byCategory)
                .sort(([, a], [, b]) => b - a)
                .slice(0, 5)
                .map(([category, amount], index) => {
                  const total = Object.values(analytics.byCategory).reduce(
                    (sum, val) => sum + val,
                    0
                  );
                  const percentage = (amount / total) * 100;

                  return (
                    <div key={category}>
                      <div className="flex items-center justify-between mb-1">
                        <span
                          className={`text-sm font-medium px-2.5 py-0.5 rounded-full ${getCategoryColor(index)}`}
                        >
                          {category}
                        </span>
                        <span className="text-sm font-semibold text-gray-900">
                          {percentage.toFixed(1)}%
                        </span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-2">
                        <div
                          className="bg-gradient-to-r from-emerald-500 to-emerald-600 h-2 rounded-full transition-all duration-300"
                          style={{ width: `${percentage}%` }}
                        />
                      </div>
                    </div>
                  );
                })}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
