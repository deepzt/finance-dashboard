# Personal Finance Dashboard

A full-stack personal finance dashboard inspired by Plaid — connect your bank accounts, track spending, and visualize your financial data.

![Tech Stack](https://img.shields.io/badge/stack-FastAPI%20%7C%20React%20%7C%20PostgreSQL%20%7C%20Docker-blue)

---

## Features

- **Bank Account Integration** — Connect real bank accounts via Plaid Link (sandbox + production ready)
- **Account Overview** — View balances across all linked accounts in one place
- **Transaction History** — Browse, search, and filter transactions by name or category
- **Spending by Category** — Interactive pie chart breaking down where your money goes
- **Monthly Spending Trends** — Bar chart showing spending patterns over time
- **Data Sync** — Refresh account balances and pull latest transactions on demand

---

## Tech Stack

| Layer | Technology |
|---|---|
| Frontend | React 18, Vite, Recharts, Tailwind CSS |
| Backend | Python, FastAPI, SQLAlchemy |
| Database | PostgreSQL 15 |
| Auth/Banking | Plaid API (Sandbox) |
| Infrastructure | Docker, Docker Compose |

---

## Architecture

```
┌─────────────────┐        ┌─────────────────┐        ┌─────────────────┐
│   React Frontend │  HTTP  │  FastAPI Backend │  SQL   │   PostgreSQL DB  │
│   (Port 5173)   │◄──────►│   (Port 8000)   │◄──────►│   (Port 5432)   │
└─────────────────┘        └────────┬────────┘        └─────────────────┘
                                    │ Plaid API
                                    ▼
                           ┌─────────────────┐
                           │   Plaid Sandbox  │
                           │  (Bank Simulator)│
                           └─────────────────┘
```

---

## Project Structure

```
Project/
├── backend/
│   ├── app/
│   │   ├── main.py              # FastAPI app + CORS
│   │   ├── database.py          # SQLAlchemy engine & session
│   │   ├── models.py            # DB models (Account, Transaction, PlaidItem)
│   │   ├── schemas.py           # Pydantic response schemas
│   │   ├── routers/
│   │   │   ├── plaid.py         # Plaid Link token, token exchange, sync
│   │   │   ├── accounts.py      # Account endpoints
│   │   │   └── transactions.py  # Transaction endpoints + analytics
│   │   └── services/
│   │       └── plaid_service.py # Plaid SDK wrapper
│   ├── requirements.txt
│   ├── Dockerfile
│   └── .env                     # (not committed) secrets go here
├── frontend/
│   ├── src/
│   │   ├── App.jsx              # Main dashboard layout + tabs
│   │   ├── components/
│   │   │   ├── PlaidLink.jsx    # Plaid Link button integration
│   │   │   ├── AccountCard.jsx  # Individual account display
│   │   │   ├── SpendingChart.jsx # Pie chart (Recharts)
│   │   │   ├── MonthlyChart.jsx  # Bar chart (Recharts)
│   │   │   └── TransactionTable.jsx # Searchable transaction list
│   │   └── services/
│   │       └── api.js           # Axios API calls
│   ├── index.html
│   └── .env                     # (not committed) API URL
├── docker-compose.yml
└── README.md
```

---

## Getting Started

### Prerequisites

- [Docker Desktop](https://www.docker.com/products/docker-desktop/)
- [Node.js 18+](https://nodejs.org/)
- A free [Plaid account](https://dashboard.plaid.com) (for API keys)

### 1. Clone the repository

```bash
git clone https://github.com/YOUR_USERNAME/finance-dashboard.git
cd finance-dashboard
```

### 2. Configure environment variables

Create `backend/.env`:

```env
DATABASE_URL=postgresql://financeuser:financepass@db:5432/financedb
PLAID_CLIENT_ID=your_plaid_client_id
PLAID_SECRET=your_plaid_sandbox_secret
PLAID_ENV=sandbox
```

Create `frontend/.env`:

```env
VITE_API_URL=http://localhost:8000
```

### 3. Start the backend + database

```bash
docker-compose up --build
```

This starts:
- PostgreSQL on port `5432`
- FastAPI on port `8000`

### 4. Start the frontend

```bash
cd frontend
npm install
npm run dev
```

Open **http://localhost:5173**

---

## Usage

1. Click **Connect Bank Account**
2. Search for any bank in the Plaid modal
3. Use sandbox credentials:
   - **Username:** `user_good`
   - **Password:** `pass_good`
   - **OTP (if prompted):** `1234`
4. Your accounts and transactions will load automatically
5. Explore the **Transactions** and **Analytics** tabs

---

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/plaid/link-token` | Generate Plaid Link token |
| POST | `/plaid/exchange-token` | Exchange public token, sync accounts & transactions |
| POST | `/plaid/sync` | Refresh account balances |
| GET | `/accounts/` | List all linked accounts |
| GET | `/transactions/` | List transactions (supports filtering) |
| GET | `/transactions/spending-by-category` | Aggregated spending per category |
| GET | `/transactions/monthly-spending` | Monthly spending totals |

API docs available at **http://localhost:8000/docs** (FastAPI Swagger UI)

---

## Environment Variables

### Backend (`backend/.env`)

| Variable | Description |
|---|---|
| `DATABASE_URL` | PostgreSQL connection string |
| `PLAID_CLIENT_ID` | Plaid client ID from dashboard |
| `PLAID_SECRET` | Plaid sandbox/production secret |
| `PLAID_ENV` | `sandbox` or `production` |

### Frontend (`frontend/.env`)

| Variable | Description |
|---|---|
| `VITE_API_URL` | Backend API base URL |

---

## License

MIT
