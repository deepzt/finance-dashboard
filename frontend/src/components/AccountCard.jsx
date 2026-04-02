export default function AccountCard({ account }) {
  const typeColors = {
    depository: "bg-green-100 text-green-700",
    credit: "bg-red-100 text-red-700",
    investment: "bg-purple-100 text-purple-700",
    loan: "bg-yellow-100 text-yellow-700",
  };

  const colorClass = typeColors[account.type] || "bg-gray-100 text-gray-700";

  return (
    <div className="bg-white rounded-xl shadow-sm p-5 border border-gray-100">
      <div className="flex justify-between items-start mb-3">
        <div>
          <p className="font-semibold text-gray-800">{account.name}</p>
          <p className="text-sm text-gray-500">{account.official_name}</p>
        </div>
        <span className={`text-xs font-medium px-2 py-1 rounded-full ${colorClass}`}>
          {account.subtype || account.type}
        </span>
      </div>
      <p className="text-2xl font-bold text-gray-900">
        ${(account.balance_current ?? 0).toLocaleString("en-US", { minimumFractionDigits: 2 })}
      </p>
      {account.balance_available != null && (
        <p className="text-sm text-gray-500 mt-1">
          Available: ${account.balance_available.toLocaleString("en-US", { minimumFractionDigits: 2 })}
        </p>
      )}
    </div>
  );
}
