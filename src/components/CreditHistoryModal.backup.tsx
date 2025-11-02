import * as React from 'react';
import { X, TrendingUp, TrendingDown, Download, Calendar, DollarSign, Zap, BarChart3 } from 'lucide-react';
import type { CreditTransaction } from '../../types';
import { CreditOperationType } from '../../types';
import { CREDIT_PRICING } from '../lib/constants';

interface CreditHistoryModalProps {
  userId: string;
  transactions: CreditTransaction[];
  currentBalance: number;
  onClose: () => void;
  t: any;
}

export const CreditHistoryModal: React.FC<CreditHistoryModalProps> = ({
  userId,
  transactions = [],
  currentBalance = 0,
  onClose,
  t
}) => {
  const [filter, setFilter] = React.useState<'all' | 'spent' | 'earned'>('all');
  const [timeRange, setTimeRange] = React.useState<'7days' | '30days' | 'all'>('30days');

  // Log for debugging
  React.useEffect(() => {
    console.log('CreditHistoryModal mounted', {
      userId,
      transactionCount: transactions.length,
      currentBalance,
      transactions: transactions.slice(0, 3)
    });
  }, [userId, transactions, currentBalance]);

  // Calculate analytics
  const analytics = React.useMemo(() => {
    const now = new Date();
    const cutoffDate = timeRange === '7days' 
      ? new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000)
      : timeRange === '30days'
      ? new Date(now.getTime() - 30 * 24 * 60 * 60 * 1000)
      : new Date(0);

    const filtered = transactions.filter(t => new Date(t.timestamp) >= cutoffDate);

    const totalSpent = filtered
      .filter(t => t.amount < 0)
      .reduce((sum, t) => sum + Math.abs(t.amount), 0);

    const totalEarned = filtered
      .filter(t => t.amount > 0)
      .reduce((sum, t) => sum + t.amount, 0);

    const transactionCount = filtered.length;

    // Feature usage breakdown
    const featureUsage = filtered
      .filter(t => t.amount < 0)
      .reduce((acc, t) => {
        const key = t.type;
        if (!acc[key]) {
          acc[key] = { count: 0, total: 0 };
        }
        acc[key].count++;
        acc[key].total += Math.abs(t.amount);
        return acc;
      }, {} as Record<string, { count: number; total: number }>);

    // Most used feature
    const mostUsed = Object.entries(featureUsage)
      .sort((a, b) => b[1].count - a[1].count)[0];

    // Daily usage for last 7 days
    const dailyUsage: Record<string, number> = {};
    const last7Days = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000);
    
    filtered
      .filter(t => new Date(t.timestamp) >= last7Days && t.amount < 0)
      .forEach(t => {
        const date = new Date(t.timestamp).toLocaleDateString('en-US', { 
          month: 'short', 
          day: 'numeric' 
        });
        dailyUsage[date] = (dailyUsage[date] || 0) + Math.abs(t.amount);
      });

    return {
      totalSpent,
      totalEarned,
      transactionCount,
      featureUsage,
      mostUsed,
      dailyUsage,
    };
  }, [transactions, timeRange]);

  // Filter transactions
  const filteredTransactions = React.useMemo(() => {
    const now = new Date();
    const cutoffDate = timeRange === '7days' 
      ? new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000)
      : timeRange === '30days'
      ? new Date(now.getTime() - 30 * 24 * 60 * 60 * 1000)
      : new Date(0);

    return transactions
      .filter(t => {
        const isInTimeRange = new Date(t.timestamp) >= cutoffDate;
        if (!isInTimeRange) return false;

        if (filter === 'spent') return t.amount < 0;
        if (filter === 'earned') return t.amount > 0;
        return true;
      })
      .sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime());
  }, [transactions, filter, timeRange]);

  // Export to CSV
  const handleExport = () => {
    const headers = ['Date', 'Type', 'Description', 'Amount', 'Balance After'];
    const rows = filteredTransactions.map(t => [
      new Date(t.timestamp).toLocaleString(),
      getOperationLabel(t.type),
      t.description,
      t.amount,
      t.balanceAfter
    ]);

    const csv = [
      headers.join(','),
      ...rows.map(row => row.map(cell => `"${cell}"`).join(','))
    ].join('\n');

    const blob = new Blob([csv], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `credit-history-${new Date().toISOString().split('T')[0]}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const getOperationLabel = (type: CreditOperationType): string => {
    const labels: Record<CreditOperationType, string> = {
      [CreditOperationType.GENERATE_CAROUSEL]: 'Generate Carousel',
      [CreditOperationType.GENERATE_IMAGE]: 'Generate Image',
      [CreditOperationType.GENERATE_VIDEO]: 'Generate Video',
      [CreditOperationType.GENERATE_CAPTION]: 'Generate Caption',
      [CreditOperationType.GENERATE_THREAD]: 'Generate Thread',
      [CreditOperationType.EDIT_IMAGE]: 'Edit Image',
      [CreditOperationType.REGENERATE_CONTENT]: 'Regenerate Content',
      [CreditOperationType.DESIGN_SUGGESTION]: 'Design Suggestion',
      [CreditOperationType.TOP_UP]: 'Top Up',
      [CreditOperationType.REFUND]: 'Refund',
    };
    return labels[type] || type;
  };

  const getOperationIcon = (type: CreditOperationType) => {
    const icons: Record<CreditOperationType, string> = {
      [CreditOperationType.GENERATE_CAROUSEL]: '📝',
      [CreditOperationType.GENERATE_IMAGE]: '🖼️',
      [CreditOperationType.GENERATE_VIDEO]: '🎥',
      [CreditOperationType.GENERATE_CAPTION]: '💬',
      [CreditOperationType.GENERATE_THREAD]: '🧵',
      [CreditOperationType.EDIT_IMAGE]: '✏️',
      [CreditOperationType.REGENERATE_CONTENT]: '🔄',
      [CreditOperationType.DESIGN_SUGGESTION]: '🎨',
      [CreditOperationType.TOP_UP]: '💰',
      [CreditOperationType.REFUND]: '↩️',
    };
    return icons[type] || '•';
  };

  const formatDate = (timestamp: string) => {
    try {
      const date = new Date(timestamp);
      const now = new Date();
      const diffMs = now.getTime() - date.getTime();
      const diffMins = Math.floor(diffMs / 60000);
      const diffHours = Math.floor(diffMs / 3600000);
      const diffDays = Math.floor(diffMs / 86400000);

      if (diffMins < 1) return 'Just now';
      if (diffMins < 60) return `${diffMins}m ago`;
      if (diffHours < 24) return `${diffHours}h ago`;
      if (diffDays < 7) return `${diffDays}d ago`;
      
      return date.toLocaleDateString('en-US', { 
        month: 'short', 
        day: 'numeric',
        year: date.getFullYear() !== now.getFullYear() ? 'numeric' : undefined
      });
    } catch (error) {
      console.error('Error formatting date:', error);
      return timestamp;
    }
  };

  // Error boundary
  if (!userId) {
    return (
      <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-xl p-6 max-w-md">
          <p className="text-red-600 dark:text-red-400">Error: User ID is required</p>
          <button onClick={onClose} className="mt-4 px-4 py-2 bg-gray-600 text-white rounded">Close</button>
        </div>
      </div>
    );
  }

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-xl w-full max-w-6xl max-h-[90vh] overflow-hidden flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-gray-200 dark:border-gray-700">
          <div>
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white flex items-center gap-2">
              <BarChart3 className="w-6 h-6" />
              Credit Analytics & History
            </h2>
            <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
              Track your credit usage and spending patterns
            </p>
          </div>
          <button
            onClick={onClose}
            className="text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Time Range Filter */}
        <div className="px-6 py-4 bg-gray-50 dark:bg-gray-900 border-b border-gray-200 dark:border-gray-700 flex items-center justify-between flex-wrap gap-4">
          <div className="flex gap-2">
            <button
              onClick={() => setTimeRange('7days')}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                timeRange === '7days'
                  ? 'bg-primary-600 text-white'
                  : 'bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700'
              }`}
            >
              Last 7 Days
            </button>
            <button
              onClick={() => setTimeRange('30days')}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                timeRange === '30days'
                  ? 'bg-primary-600 text-white'
                  : 'bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700'
              }`}
            >
              Last 30 Days
            </button>
            <button
              onClick={() => setTimeRange('all')}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                timeRange === 'all'
                  ? 'bg-primary-600 text-white'
                  : 'bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700'
              }`}
            >
              All Time
            </button>
          </div>

          <button
            onClick={handleExport}
            className="flex items-center gap-2 px-4 py-2 bg-green-600 hover:bg-green-700 text-white rounded-lg text-sm font-medium transition-colors"
          >
            <Download className="w-4 h-4" />
            Export CSV
          </button>
        </div>

        {/* Analytics Cards */}
        <div className="p-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {/* Current Balance */}
          <div className="bg-gradient-to-br from-blue-500 to-blue-600 rounded-lg p-4 text-white">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-medium opacity-90">Current Balance</span>
              <DollarSign className="w-5 h-5 opacity-75" />
            </div>
            <div className="text-3xl font-bold">{currentBalance}</div>
            <div className="text-xs opacity-75 mt-1">credits available</div>
          </div>

          {/* Total Spent */}
          <div className="bg-gradient-to-br from-red-500 to-red-600 rounded-lg p-4 text-white">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-medium opacity-90">Total Spent</span>
              <TrendingDown className="w-5 h-5 opacity-75" />
            </div>
            <div className="text-3xl font-bold">{analytics.totalSpent}</div>
            <div className="text-xs opacity-75 mt-1">credits used</div>
          </div>

          {/* Total Earned */}
          <div className="bg-gradient-to-br from-green-500 to-green-600 rounded-lg p-4 text-white">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-medium opacity-90">Total Earned</span>
              <TrendingUp className="w-5 h-5 opacity-75" />
            </div>
            <div className="text-3xl font-bold">{analytics.totalEarned}</div>
            <div className="text-xs opacity-75 mt-1">credits received</div>
          </div>

          {/* Transactions */}
          <div className="bg-gradient-to-br from-purple-500 to-purple-600 rounded-lg p-4 text-white">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-medium opacity-90">Transactions</span>
              <Calendar className="w-5 h-5 opacity-75" />
            </div>
            <div className="text-3xl font-bold">{analytics.transactionCount}</div>
            <div className="text-xs opacity-75 mt-1">
              {timeRange === '7days' ? 'in last 7 days' : timeRange === '30days' ? 'in last 30 days' : 'all time'}
            </div>
          </div>
        </div>

        {/* Feature Usage Breakdown */}
        {Object.keys(analytics.featureUsage).length > 0 && (
          <div className="px-6 pb-6">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-3 flex items-center gap-2">
              <Zap className="w-5 h-5" />
              Feature Usage Breakdown
            </h3>
            <div className="bg-gray-50 dark:bg-gray-900 rounded-lg p-4">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
                {Object.entries(analytics.featureUsage)
                  .sort((a, b) => b[1].total - a[1].total)
                  .map(([type, data]) => (
                    <div
                      key={type}
                      className="bg-white dark:bg-gray-800 rounded-lg p-3 flex items-center justify-between"
                    >
                      <div className="flex items-center gap-3">
                        <span className="text-2xl">{getOperationIcon(type as CreditOperationType)}</span>
                        <div>
                          <div className="text-sm font-medium text-gray-900 dark:text-white">
                            {getOperationLabel(type as CreditOperationType)}
                          </div>
                          <div className="text-xs text-gray-500 dark:text-gray-400">
                            {data.count} {data.count === 1 ? 'time' : 'times'}
                          </div>
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="text-lg font-bold text-red-600 dark:text-red-400">
                          -{data.total}
                        </div>
                        <div className="text-xs text-gray-500 dark:text-gray-400">credits</div>
                      </div>
                    </div>
                  ))}
              </div>
            </div>
          </div>
        )}

        {/* Transaction List */}
        <div className="flex-1 overflow-hidden flex flex-col">
          <div className="px-6 pb-3 flex items-center gap-2">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Transaction History</h3>
            <div className="flex gap-1 ml-auto">
              <button
                onClick={() => setFilter('all')}
                className={`px-3 py-1 rounded text-xs font-medium transition-colors ${
                  filter === 'all'
                    ? 'bg-primary-600 text-white'
                    : 'bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-300 dark:hover:bg-gray-600'
                }`}
              >
                All
              </button>
              <button
                onClick={() => setFilter('spent')}
                className={`px-3 py-1 rounded text-xs font-medium transition-colors ${
                  filter === 'spent'
                    ? 'bg-primary-600 text-white'
                    : 'bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-300 dark:hover:bg-gray-600'
                }`}
              >
                Spent
              </button>
              <button
                onClick={() => setFilter('earned')}
                className={`px-3 py-1 rounded text-xs font-medium transition-colors ${
                  filter === 'earned'
                    ? 'bg-primary-600 text-white'
                    : 'bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-300 dark:hover:bg-gray-600'
                }`}
              >
                Earned
              </button>
            </div>
          </div>

          <div className="flex-1 overflow-y-auto px-6 pb-6">
            {filteredTransactions.length === 0 ? (
              <div className="text-center py-12 text-gray-500 dark:text-gray-400">
                <Calendar className="w-12 h-12 mx-auto mb-3 opacity-50" />
                <p>No transactions found</p>
                <p className="text-sm mt-1">Try adjusting your filters</p>
              </div>
            ) : (
              <div className="space-y-2">
                {filteredTransactions.map((transaction) => (
                  <div
                    key={transaction.id}
                    className="bg-white dark:bg-gray-800 rounded-lg p-4 flex items-center justify-between hover:shadow-md transition-shadow"
                  >
                    <div className="flex items-center gap-4">
                      <div className="text-3xl">{getOperationIcon(transaction.type)}</div>
                      <div>
                        <div className="font-medium text-gray-900 dark:text-white">
                          {getOperationLabel(transaction.type)}
                        </div>
                        <div className="text-sm text-gray-600 dark:text-gray-400">
                          {transaction.description}
                        </div>
                        <div className="text-xs text-gray-500 dark:text-gray-500 mt-1">
                          {formatDate(transaction.timestamp)}
                        </div>
                      </div>
                    </div>
                    <div className="text-right">
                      <div
                        className={`text-xl font-bold ${
                          transaction.amount > 0
                            ? 'text-green-600 dark:text-green-400'
                            : 'text-red-600 dark:text-red-400'
                        }`}
                      >
                        {transaction.amount > 0 ? '+' : ''}{transaction.amount}
                      </div>
                      <div className="text-xs text-gray-500 dark:text-gray-400">
                        Balance: {transaction.balanceAfter}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
