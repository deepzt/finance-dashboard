import { useState, useEffect, useCallback } from "react";
import PlaidLinkButton from "./components/PlaidLink";
import AccountCard from "./components/AccountCard";
import SpendingChart from "./components/SpendingChart";
import MonthlyChart from "./components/MonthlyChart";
import TransactionTable from "./components/TransactionTable";
import {
  getAccounts,
  getTransactions,
  getSpendingByCategory,
  getMonthlySpending,
  syncData,
} from "./services/api";

export default function App() {
  const [accounts, setAccounts] = useState([]);
  const [transactions, setTransactions] = useState([]);
  const [categoryData, setCategoryData] = useState([]);
  const [monthlyData, setMonthlyData] = useState([]);
  const [loading, setLoading] = useState(false);
  const [activeTab, setActiveTab] = useState("overview");

  const loadData = useCallback(async () => {
    setLoading(true);
    try {
      const [accs, txns, cats, monthly] = await Promise.all([
        getAccounts(),
        getTransactions({ limit: 200 }),
        getSpendingByCategory(),
        getMonthlySpending(),
      ]);
      setAccounts(accs.data);
      setTransactions(txns.data);
      setCategoryData(cats.data);
      setMonthlyData(monthly.data);
    } catch (e) {
      console.error(e);
    }
    setLoading(false);
  }, []);

  useEffect(() => {
    loadData();
  }, [loadData]);

  const totalBalance = accounts.reduce((sum, a) => sum + (a.balance_current || 0), 0);
  const totalSpending = transactions.filter((t) => t.amount > 0).reduce((sum, t) => sum + t.amount, 0);

  const tabs = ["overview", "transactions", "analytics"];

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
            <span className="text-white font-bold text-sm">F</span>
          </div>
          <h1 className="text-xl font-bold text-gray-900">Finance Dashboard</h1>
        </div>
        <div className="flex gap-3">
          <button
            onClick={() => syncData().then(loadData)}
            className="text-sm text-gray-600 hover:text-gray-900 border border-gray-200 px-4 py-2 rounded-lg transition"
          >
            Sync
          </button>
          <PlaidLinkButton onSuccess={loadData} />
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-6 py-8">
        {/* Summary Cards */}
        <div className="grid grid-cols-3 gap-4 mb-8">
          <div className="bg-white rounded-xl p-5 shadow-sm border border-gray-100">
            <p className="text-sm text-gray-500 mb-1">Total Balance</p>
            <p className="text-3xl font-bold text-gray-900">
              ${totalBalance.toLocaleString("en-US", { minimumFractionDigits: 2 })}
            </p>
          </div>
          <div className="bg-white rounded-xl p-5 shadow-sm border border-gray-100">
            <p className="text-sm text-gray-500 mb-1">Linked Accounts</p>
            <p className="text-3xl font-bold text-gray-900">{accounts.length}</p>
          </div>
          <div className="bg-white rounded-xl p-5 shadow-sm border border-gray-100">
            <p className="text-sm text-gray-500 mb-1">Total Spending (90d)</p>
            <p className="text-3xl font-bold text-red-500">
              ${totalSpending.toLocaleString("en-US", { minimumFractionDigits: 2 })}
            </p>
          </div>
        </div>

        {/* Tabs */}
        <div className="flex gap-1 bg-gray-100 p-1 rounded-lg w-fit mb-6">
          {tabs.map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-4 py-2 rounded-md text-sm font-medium capitalize transition ${
                activeTab === tab
                  ? "bg-white text-gray-900 shadow-sm"
                  : "text-gray-500 hover:text-gray-700"
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        {loading && (
          <div className="text-center py-12 text-gray-400">Loading...</div>
        )}

        {!loading && activeTab === "overview" && (
          <div>
            {accounts.length === 0 ? (
              <div className="bg-white rounded-xl p-12 text-center shadow-sm border border-gray-100">
                <p className="text-gray-500 text-lg mb-4">No accounts connected yet.</p>
                <PlaidLinkButton onSuccess={loadData} />
              </div>
            ) : (
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                {accounts.map((acc) => (
                  <AccountCard key={acc.id} account={acc} />
                ))}
              </div>
            )}
          </div>
        )}

        {!loading && activeTab === "transactions" && (
          <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
            <h2 className="text-lg font-semibold text-gray-800 mb-4">Recent Transactions</h2>
            <TransactionTable transactions={transactions} />
          </div>
        )}

        {!loading && activeTab === "analytics" && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
              <h2 className="text-lg font-semibold text-gray-800 mb-4">Spending by Category</h2>
              <SpendingChart data={categoryData} />
            </div>
            <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
              <h2 className="text-lg font-semibold text-gray-800 mb-4">Monthly Spending</h2>
              <MonthlyChart data={monthlyData} />
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
