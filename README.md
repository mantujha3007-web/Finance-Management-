# OptiWealth

**OptiWealth** is a personal finance workspace organized into two sub-projects:

1. **`Frontend/`** — A React + TypeScript + Vite **Personal Finance Dashboard** (branded **JM Solutionss** in the UI) for tracking balances, income, expenses, budgets, payment cards, savings goals, analytics, and CSV/Excel report exports.
2. **`Backend/`** — A Node.js + Express 5 + MongoDB **Authentication & Session Management API** featuring user registration, Gmail OAuth2 email OTP verification, JWT access tokens, rotating HTTP-only refresh token cookies, and MongoDB-backed multi-device session revocation.

> [!NOTE]
> **Current Architecture Status:** `Frontend/` and `Backend/` currently run independently. The Frontend operates entirely client-side using browser `localStorage` seeded with mock data, and does not yet call the Backend `/api/auth` endpoints. Similarly, the Backend currently implements authentication and session management only (no finance CRUD endpoints or CORS middleware yet).

---

## Repository Structure

```text
OptiWealth/
├── Backend/
│   ├── server.js                      # Connects to MongoDB and starts Express on port 3000
│   ├── package.json                   # Express 5, Mongoose 9, JWT, Nodemailer, Morgan, Cookie-Parser
│   ├── .env.example                   # Required environment variable template
│   ├── README.md                      # Detailed Gmail OAuth2 setup & backend notes
│   └── src/
│       ├── app.js                     # Express middleware (json, morgan, cookieParser) & /api/auth mount
│       ├── config/
│       │   ├── config.js              # Loads and validates required env vars via dotenv
│       │   └── database.js            # Mongoose connection helper
│       ├── controllers/
│       │   └── auth.controller.js     # Register, verify email, login, getMe, refresh, logout, logoutAll
│       ├── models/
│       │   ├── user.model.js          # User schema (username, email, SHA-256 password, verified)
│       │   ├── session.model.js       # Session schema (user ref, refreshTokenHash, ip, userAgent, revoked)
│       │   └── otp.model.js           # OTP schema (email, user ref, otpHash, timestamps)
│       ├── routes/
│       │   └── auth.routes.js         # Auth router mounted at /api/auth
│       ├── services/
│       │   └── email.service.js       # Nodemailer Gmail OAuth2 transporter & sendEmail()
│       └── utils/
│           └── utils.js               # 6-digit OTP generator & HTML email template
└── Frontend/
    ├── index.html                     # HTML entry ("JM Solutionss Finance Dashboard")
    ├── package.json                   # React 18, TypeScript, Vite, React Router 6, Chart.js, XLSX, Lucide
    ├── brandGuidelines.md             # JM Solutionss visual identity, palette & typography guide
    ├── gemini.md                      # Original product/MVP specification
    └── src/
        ├── main.tsx                   # React root mount
        ├── App.tsx                    # BrowserRouter + FinanceProvider + route definitions
        ├── index.css                  # Design tokens, base typography, button/card/input classes
        ├── models/
        │   └── types.ts               # TypeScript interfaces (User, Transaction, Category, Card, Goal, Budget)
        ├── data/
        │   └── mockData.ts            # Initial seed data & 17 default income/expense categories
        ├── context/
        │   └── FinanceContext.tsx     # Global state & localStorage persistence (jm_finance_*)
        ├── components/
        │   ├── layout/                # Layout shell, fixed Sidebar (JM Solutionss), sticky Header + dark mode
        │   └── dashboard/             # MetricsWidget, IncomeChart, BudgetChart, RecentTransactions, SpendingLimits, CardsWidget
        └── pages/                     # Transactions, Wallet, Goals, Analytics, Reports
```

---

## What the Frontend Actually Does (`Frontend/`)

The Frontend (`finance-dashboard`) is a single-page application styled according to `Frontend/brandGuidelines.md` (JM Dark Blue `#2E3A8C`, JM Light Blue `#4A5FD9`, JM Navy `#1A2254`, and the `Inter` typeface).

### State Management & Local Storage (`FinanceContext`)

`FinanceProvider` (`Frontend/src/context/FinanceContext.tsx`) manages application state in React and persists it in browser `localStorage`:

- **First-load seeding:** When `jm_finance_user` is not present in `localStorage`, it seeds five keys from `Frontend/src/data/mockData.ts`:
  - `jm_finance_user` — Default profile (`John Doe`, `john@example.com`, currency `USD`, `monthlySpendingLimit: 5000`).
  - `jm_finance_transactions` — 6 sample transactions (Salary, Whole Foods Market, Uber, Upwork, Netflix, City Apartments).
  - `jm_finance_cards` — 2 masked cards (Visa ending `4242` and Mastercard ending `8811`).
  - `jm_finance_goals` — 2 savings goals (`Emergency Fund` at `$4,500 / $10,000` and `New Car Down Payment` at `$1,200 / $5,000`).
  - `jm_finance_budgets` — 3 monthly category budgets (`Food & Grocery`, `Entertainment`, `Transportation`).
- **Default Categories (`defaultCategories`):** 10 expense categories (`Food & Grocery`, `Transportation`, `Entertainment`, `Healthcare`, `Shopping`, `Bills & Utilities`, `Travel`, `Education`, `Subscriptions`, `Other`) and 7 income categories (`Salary`, `Freelance`, `Investments`, `Rental Income`, `Gifts`, `Refunds`, `Other Income`).
- **Actions exposed:** `addTransaction`, `deleteTransaction`, `addCard`, `deleteCard`, `addGoal`, `updateGoalAmount`, and `deleteGoal`.
- **Persistence behavior:** Updates to `user`, `transactions`, `cards`, and `goals` sync back to `localStorage` whenever their arrays are non-empty (`budgets` is seeded on first load and read-only in the current context).

### Pages & Features

| Route | Component | Implemented Behavior |
| :--- | :--- | :--- |
| `/` | `Dashboard` | Displays 4 live KPI cards, monthly income bar chart, budget doughnut chart, top-5 recent transactions list, monthly spending limit progress bar, and primary card preview. |
| `/transactions` | `Transactions` | Lists all transactions with initials avatar, truncated `#ID`, category, date, status badge (`completed`, `pending`, `failed`), and +/- amount. Includes live search (by recipient or category) and an inline **Add Transaction** form. |
| `/wallet` | `Wallet` | Displays saved payment cards with network-styled gradients (`visa`, `mastercard`, or fallback JM navy/blue). Includes an **Add Card** form that auto-detects card network by leading digit (`4` = Visa, `5` = Mastercard, `3` = Amex) and stores only the **last 4 digits**. |
| `/goals` | `Goals` | Lists savings goals with target dates, saved vs. target amounts, percentage progress bars, and remaining balances. Supports creating new goals (**Create Goal**) and contributing funds (**Add Funds**). |
| `/analytics` | `Analytics` | Embeds the `IncomeChart` view and references the Dashboard's Budget chart for current-month expense breakdown. |
| `/reports` | `Reports` | Shows total logged transaction count and provides working client-side downloads for **CSV** (`transactions_report.csv`) and **Excel** (`transactions_report.xlsx` via SheetJS/`xlsx`). |

### Dashboard Calculations & Widgets

- **`MetricsWidget`:** Dynamically calculates from `transactions`:
  - **Total Balance** = total cumulative `income` minus total cumulative `expense` (plus % change vs. estimated balance prior to the current month's net flow).
  - **Total Income** = current calendar month income + % change vs. previous month.
  - **Total Expense** = current calendar month expenses + negated % change vs. previous month.
  - **Total Savings** = current month income minus current month expenses + % change vs. previous month.
- **`IncomeChart`:** Chart.js `Bar` chart (`Jan`–`Dec`) aggregating current-year income transactions into **Fixed Income** (`Salary`, `Rental Income`) vs. **Variable Income** (all other income categories). *(Note: the period selector dropdown updates component state, while the chart currently renders the full current-year dataset.)*
- **`BudgetChart`:** Chart.js `Doughnut` chart (`75%` cutout) displaying allocated amounts from `budgets` with total allocated and total spent centered inside the ring.
- **`SpendingLimits`:** Sums current-month `expense` transactions against `user.monthlySpendingLimit` (`$5,000` default) and styles the progress bar by usage (`#4A5FD9` ≤ 70%, `#F59E0B` > 70%, `#EF4444` > 85%).
- **`RecentTransactions` & `CardsWidget`:** Preview the first 5 transactions (`transactions.slice(0, 5)`) and first card (`cards.slice(0, 1)`), linking to `/transactions` and `/wallet` respectively.
- **`Header`:** Includes a working Dark/Light mode toggle (`body.dark-mode` CSS variables in `Header.css`), user profile display, and UI placeholders for global search, settings, and notifications.

> [!NOTE]
> Some UI controls in the Frontend are visual placeholders for planned features listed in `Frontend/gemini.md`: the header search bar, settings/notifications buttons, the `Filter` button on `/transactions`, transaction/card/goal edit & delete buttons in the page UIs (even where delete helpers exist in `FinanceContext`), period dropdown filtering on charts/recent transactions, and PDF export on `/reports`.

---

## What the Backend Actually Does (`Backend/`)

The Backend (`login`) is an Express 5 REST API connected to MongoDB via Mongoose 9 that handles account registration, email verification via OTP, JWT authentication, and server-side refresh session tracking.

### Core Modules

- **`server.js` & `src/app.js`:** Calls `connectDB()`, attaches `express.json()`, `morgan("dev")`, and `cookieParser()`, mounts `authRouter` at `/api/auth`, and listens on port `3000`.
- **`src/config/config.js`:** Loads `.env` via `dotenv` and throws immediately on startup if any of the 6 required variables are missing (`MONGODB_URI`, `JWT_SECRET`, `GOOGLE_CLIENT_ID`, `GOOGLE_CLIENT_SECRET`, `GOOGLE_REFRESH_TOKEN`, `GOOGLE_USER`).
- **MongoDB Models:**
  - `users` (`user.model.js`): Stores `username` (unique), `email` (unique), SHA-256 `password` hash, and `verified` (`Boolean`, default `false`).
  - `sessions` (`session.model.js`): Stores `user` reference, SHA-256 `refreshTokenHash`, client `ip`, `userAgent`, `revoked` flag (default `false`), and `timestamps`.
  - `otp` (`otp.model.js`): Stores `email`, `user` reference, SHA-256 `otpHash`, and `timestamps`.
- **Email Delivery (`src/services/email.service.js` & `src/utils/utils.js`):** Configures a `nodemailer` transporter using Gmail OAuth2 (`config.GOOGLE_*`), verifies SMTP/OAuth connectivity on startup, generates 6-digit numeric OTPs (`100000`–`999999`), and sends HTML OTP emails.

### Authentication & Session Flow

1. **Registration (`POST /api/auth/register`):**
   - Accepts `{ username, email, password }`.
   - Checks if `username` or `email` already exists (`409` if found).
   - Hashes the password with SHA-256 (`crypto.createHash("sha256")`) and creates the user with `verified: false`.
   - Generates a 6-digit OTP, stores its SHA-256 hash in the `otp` collection, sends the verification email, and returns `201`.
2. **Email Verification (`GET /api/auth/verify-email`):**
   - Reads `{ otp, email }` from `req.body`, hashes `otp` with SHA-256, and looks up a matching document in `otp`.
   - Marks the associated user `verified: true`, deletes all OTP records for that user, and returns `200`.
3. **Login (`POST /api/auth/login`):**
   - Accepts `{ email, password }`.
   - Rejects unknown users, unverified accounts (`!user.verified` -> `401 "Email not verified"`), or mismatched SHA-256 password hashes.
   - Signs a 7-day JWT `refreshToken` (`{ id }`), hashes it with SHA-256, creates a session record in MongoDB (`ip`, `userAgent`), and signs a 15-minute JWT `accessToken` (`{ id, sessionId }`).
   - Sets `refreshToken` in an `httpOnly`, `secure`, `sameSite: "strict"` cookie and returns `accessToken` + user info (`username`, `email`).
4. **Current User (`GET /api/auth/get-me`):**
   - Reads the Bearer token from `Authorization: Bearer <accessToken>`, verifies it with `JWT_SECRET`, queries the user by `decoded.id`, and returns `{ username, email }`.
5. **Token Rotation (`GET /api/auth/refresh-token`):**
   - Reads the `refreshToken` cookie, verifies the JWT, and checks for a non-revoked session matching `sha256(refreshToken)`.
   - Issues a new 15-minute `accessToken` and a rotated 7-day `refreshToken`, updates `session.refreshTokenHash` in MongoDB, and resets the `refreshToken` cookie.
6. **Logout (`GET /api/auth/logout` & `GET /api/auth/logout-all`):**
   - `/logout` marks the current session matching `sha256(refreshToken)` as `revoked: true` and clears the `refreshToken` cookie.
   - `/logout-all` verifies the `refreshToken` cookie and revokes all active (`revoked: false`) sessions for `decoded.id`.

### API Endpoints (`/api/auth`)

| Method | Endpoint | Auth / Input | Description |
| :--- | :--- | :--- | :--- |
| `POST` | `/api/auth/register` | Body: `{ username, email, password }` | Creates unverified user and emails 6-digit OTP |
| `GET` | `/api/auth/verify-email` | Body: `{ email, otp }` | Verifies OTP hash, sets `verified: true`, deletes OTPs |
| `POST` | `/api/auth/login` | Body: `{ email, password }` | Verifies user & password, creates session, sets cookie, returns `accessToken` |
| `GET` | `/api/auth/get-me` | Header: `Authorization: Bearer <token>` | Returns `{ username, email }` for authenticated user |
| `GET` | `/api/auth/refresh-token` | Cookie: `refreshToken` | Rotates refresh token in DB/cookie and returns new `accessToken` |
| `GET` | `/api/auth/logout` | Cookie: `refreshToken` | Revokes current session and clears `refreshToken` cookie |
| `GET` | `/api/auth/logout-all` | Cookie: `refreshToken` | Revokes all active sessions for the user |

### Current Backend Implementation Notes

The points below reflect exact behaviors in the current `Backend/src/controllers/auth.controller.js` source:
- `GET /api/auth/verify-email` is registered as `GET` while reading `{ otp, email }` from `req.body`, and `findByIdAndUpdate` omits `{ new: true }`, so the response payload echoes the pre-update `verified` boolean even though the database document is updated to `true`.
- In `register`, the duplicate-user check (`if (isAlreadyRegistered)`) sends `409` without a `return` statement before continuing.
- In `login`, the `refreshToken` cookie `maxAge` is written as `7 * 24 * 60 * 100` ms (~16.8 minutes) rather than `7 * 24 * 60 * 60 * 1000` ms (used in `refreshToken`).
- `logoutAll` revokes all active sessions in MongoDB without calling `res.clearCookie("refreshToken")`.
- Passwords, OTPs, and refresh tokens are hashed with `SHA-256`.
- `secure: true` cookies require HTTPS (or localhost handling depending on client/browser) during local testing.

---

## Getting Started

### Prerequisites

- **Node.js** (v18+ recommended for ESM & Vite 5) and **npm**
- **MongoDB** instance (local or MongoDB Atlas URI) — required for `Backend/`
- **Google Cloud OAuth2 credentials + Gmail refresh token** — required for `Backend/` OTP emails (see `Backend/README.md` for step-by-step setup instructions)

### 1. Run the Frontend

```bash
cd Frontend
npm install
npm run dev
```

Additional Frontend scripts in `Frontend/package.json`:
- `npm run build` — Type-checks with `tsc` and builds production assets via Vite (`Frontend/dist/`)
- `npm run lint` — Runs ESLint across `.ts` / `.tsx` files
- `npm run preview` — Previews the production Vite build

### 2. Run the Backend

1. Create `Backend/.env` using `Backend/.env.example`:

   ```env
   MONGODB_URI=your_mongodb_connection_string
   JWT_SECRET=your_jwt_secret
   GOOGLE_CLIENT_ID=your_google_oauth_client_id
   GOOGLE_CLIENT_SECRET=your_google_oauth_client_secret
   GOOGLE_REFRESH_TOKEN=your_google_oauth_refresh_token
   GOOGLE_USER=your_gmail_address
   ```

   *(See `Backend/README.md` for instructions on enabling the Gmail API, creating OAuth2 credentials, and generating `GOOGLE_REFRESH_TOKEN` via OAuth 2.0 Playground.)*

2. Install dependencies and start the server:

   ```bash
   cd Backend
   npm install
   npm run dev
   ```

   The server connects to MongoDB and listens on **`http://localhost:3000`** with auth routes available under **`/api/auth`**.

---

## Integration Gaps / Next Steps

To turn `OptiWealth` into a unified full-stack application, the remaining integration work between the two modules includes:
1. Enabling CORS in `Backend/src/app.js` with `credentials: true` for the Frontend origin.
2. Adding Login, Registration, and Email OTP Verification views in `Frontend/` connected to `/api/auth/*` (replacing or augmenting the default `mockUser`).
3. Adding backend MongoDB models/endpoints for Transactions, Cards, Goals, Budgets, and User Preferences (`monthlySpendingLimit`), and updating `FinanceContext.tsx` to persist via API calls instead of `localStorage` alone.
4. Wiring the remaining UI placeholders (Header search, Notifications, Settings, `/transactions` Filter/Edit/Delete, chart period filters, and PDF export).
