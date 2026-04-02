import { useState } from "react";

export default function TransactionTable({ transactions }) {
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("");

  const categories = [...new Set(transactions.map((t) => t.category).filter(Boolean))];

  const filtered = transactions.filter((t) => {
    const matchSearch = t.name.toLowerCase().includes(search.toLowerCase());
    const matchCategory = filter ? t.category === filter : true;
    return matchSearch && matchCategory;
  });

  return (
    <div>
      <div className="flex gap-3 mb-4">
        <input
          type="text"
          placeholder="Search transactions..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="border border-gray-200 rounded-lg px-3 py-2 text-sm flex-1 focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
        <select
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
          className="border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
        >
          <option value="">All Categories</option>
          {categories.map((c) => (
            <option key={c} value={c}>{c}</option>
          ))}
        </select>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="text-left text-gray-500 border-b border-gray-100">
              <th className="pb-3 font-medium">Date</th>
              <th className="pb-3 font-medium">Name</th>
              <th className="pb-3 font-medium">Category</th>
              <th className="pb-3 font-medium text-right">Amount</th>
            </tr>
          </thead>
          <tbody>
            {filtered.length === 0 ? (
              <tr>
                <td colSpan={4} className="text-center text-gray-400 py-8">
                  No transactions found.
                </td>
              </tr>
            ) : (
              filtered.map((t) => (
                <tr key={t.id} className="border-b border-gray-50 hover:bg-gray-50">
                  <td className="py-3 text-gray-500">{t.date}</td>
                  <td className="py-3 text-gray-800 font-medium">{t.name}</td>
                  <td className="py-3">
                    {t.category && (
                      <span className="bg-blue-50 text-blue-600 text-xs px-2 py-1 rounded-full">
                        {t.category}
                      </span>
                    )}
                  </td>
                  <td className={`py-3 text-right font-semibold ${t.amount > 0 ? "text-red-500" : "text-green-500"}`}>
                    {t.amount > 0 ? "-" : "+"}${Math.abs(t.amount).toFixed(2)}
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
