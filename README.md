# ChainCart – Authentication-Based E-Commerce Dashboard

A production-ready, fully responsive e-commerce dashboard built with React 18, Redux Toolkit, and Tailwind CSS. Features session-managed authentication, product browsing via FakeStore API, shopping cart management, and user profile editing — all without a backend.

## Tech Stack

| Category     | Technology                     |
|-------------|-------------------------------|
| Framework   | React 18 + Vite               |
| Routing     | React Router v6               |
| State       | Redux Toolkit                 |
| Styling     | Tailwind CSS v3               |
| Data API    | FakeStore API                 |
| Persistence | localStorage (no backend)     |
| Deployment  | Vercel                        |

## Features

- **Authentication**: Register/Login with localStorage persistence and 5-minute session expiry
- **Session Management**: Auto-logout on expiry, live countdown timer, session validated on every route change
- **Products**: Responsive grid (1-4 columns), loading skeletons, error handling, fetched via createAsyncThunk
- **Cart**: Add/remove items, quantity controls, duplicate prevention, subtotals, order summary
- **Profile**: Edit name, email, password with view/edit toggle and localStorage persistence
- **Dashboard**: Collapsible sidebar, sticky navbar, cart badge, mobile-responsive layout

## Folder Structure

```
src/
├── app/              # Redux store + rootReducer
├── features/         # Feature-first modules (auth, products, cart, profile)
├── components/       # Shared layout, UI primitives, route guards
├── hooks/            # Custom hooks (useAuth, useSession, useCart, useLocalStorage)
├── utils/            # Session + localStorage utilities
├── constants/        # App constants (API_URL, SESSION_DURATION)
├── App.jsx           # Route definitions
└── main.jsx          # Entry point (Provider + Router)
```

## Getting Started

### Prerequisites
- Node.js 18+
- npm 9+

### Installation

```bash
git clone https://github.com/BharudeSahil/ChainCart.git
cd ChainCart
npm install
```

### Development

```bash
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

### Production Build

```bash
npm run build
npm run preview
```

## Deployment (Vercel)

1. Push code to GitHub
2. Import repository in [Vercel Dashboard](https://vercel.com)
3. Framework: **Vite** | Build: `npm run build` | Output: `dist`
4. No environment variables needed
5. `vercel.json` handles SPA routing rewrites automatically

## Session Security

- Sessions expire after **5 minutes** (configurable in `constants/index.js`)
- Auto-logout fires when countdown reaches zero
- Session validated on: app load, route changes, page refresh
- All dashboard routes blocked without valid session
