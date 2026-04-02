import axios from "axios";

const API = axios.create({
  baseURL: import.meta.env.VITE_API_URL || "http://localhost:8000",
});

export const getLinkToken = () => API.get("/plaid/link-token");
export const exchangeToken = (public_token) =>
  API.post("/plaid/exchange-token", { public_token });
export const syncData = () => API.post("/plaid/sync");
export const getAccounts = () => API.get("/accounts/");
export const getTransactions = (params) =>
  API.get("/transactions/", { params });
export const getSpendingByCategory = () =>
  API.get("/transactions/spending-by-category");
export const getMonthlySpending = () =>
  API.get("/transactions/monthly-spending");
