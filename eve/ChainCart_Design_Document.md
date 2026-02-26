**ChainCart**

Technical Design Document

Authentication-Based E-Commerce Dashboard

Prepared for Antigravity

Version 1.0 · February 2026

  ----------------------- -----------------------------------------------
  **Category**            **Technology**

  Framework               React 18 + Vite

  Routing                 React Router v6

  State                   Redux Toolkit

  Styling                 Tailwind CSS v3

  Data API                FakeStore API / DummyJSON

  Persistence             localStorage (no backend)

  Deployment              Vercel
  ----------------------- -----------------------------------------------

**1. Project Overview**

ChainCart is a production-ready, fully responsive e-commerce dashboard
built without a backend. It demonstrates advanced React architecture
through a session-managed authentication flow, global state management
via Redux Toolkit, and a SaaS-grade UI designed with Tailwind CSS.

This document serves as the complete technical blueprint for Antigravity
to implement the application. It covers every layer of the system:
folder structure, component architecture, state management, session
logic, UI wireframes, design system, and performance strategy.

**2. Folder Structure**

The project follows a feature-first modular structure that scales
cleanly as the application grows. Each feature owns its own components,
hooks, and sub-logic, while shared utilities and design system elements
live at the root level.

> src/
>
> ├── app/
>
> │ ├── store.js \# Redux store configuration
>
> │ └── rootReducer.js \# Combined reducers
>
> ├── features/
>
> │ ├── auth/
>
> │ │ ├── authSlice.js \# Auth Redux state
>
> │ │ ├── Register.jsx \# Registration page
>
> │ │ └── Login.jsx \# Login page
>
> │ ├── products/
>
> │ │ ├── productsSlice.js \# Products Redux state
>
> │ │ ├── Products.jsx \# Product listing page
>
> │ │ └── ProductCard.jsx \# Individual product card
>
> │ ├── cart/
>
> │ │ ├── cartSlice.js \# Cart Redux state
>
> │ │ └── Cart.jsx \# Cart page
>
> │ └── profile/
>
> │ ├── profileSlice.js \# Profile Redux state
>
> │ └── Profile.jsx \# Profile page
>
> ├── components/
>
> │ ├── layout/
>
> │ │ ├── DashboardLayout.jsx \# Sidebar + Navbar wrapper
>
> │ │ ├── Sidebar.jsx \# Collapsible sidebar
>
> │ │ └── Navbar.jsx \# Top navigation bar
>
> │ ├── ui/
>
> │ │ ├── Button.jsx \# Reusable button component
>
> │ │ ├── Input.jsx \# Reusable input field
>
> │ │ ├── Card.jsx \# Base card wrapper
>
> │ │ ├── Badge.jsx \# Status/count badges
>
> │ │ ├── Skeleton.jsx \# Loading skeleton component
>
> │ │ └── EmptyState.jsx \# Empty state illustrations
>
> │ └── guards/
>
> │ └── ProtectedRoute.jsx \# Route auth guard
>
> ├── hooks/
>
> │ ├── useAuth.js \# Auth state + actions
>
> │ ├── useSession.js \# Session timer + expiry
>
> │ ├── useCart.js \# Cart helpers
>
> │ └── useLocalStorage.js \# localStorage abstraction
>
> ├── utils/
>
> │ ├── session.js \# Session create/validate/clear
>
> │ └── storage.js \# Typed localStorage helpers
>
> ├── constants/
>
> │ └── index.js \# SESSION_DURATION, API_URL, etc.
>
> ├── App.jsx \# Route definitions
>
> └── main.jsx \# Redux Provider + Router

This structure ensures clean separation between feature logic, shared UI
primitives, layout scaffolding, and utility functions. Adding new
features requires touching only the relevant feature folder.

**3. Component Architecture**

**3.1 App Entry & Routing (App.jsx)**

The application uses React Router v6 with a flat route tree. All
dashboard routes are nested under a single protected route wrapper. The
ProtectedRoute component checks session validity before rendering
children.

  --------------------- ------------------------ -------------------------
  **Route**             **Component**            **Access**

  /                     Redirect → /login        Public

  /register             Register.jsx             Public

  /login                Login.jsx                Public

  /dashboard            DashboardLayout (outlet) Protected

  /dashboard/products   Products.jsx             Protected

  /dashboard/cart       Cart.jsx                 Protected

  /dashboard/profile    Profile.jsx              Protected

  \*                    Redirect → /login        Public
  --------------------- ------------------------ -------------------------

**3.2 Layout Components**

**DashboardLayout.jsx**

The root layout for all authenticated pages. It composes Sidebar and
Navbar, manages the mobile sidebar toggle state, and renders an outlet
for nested routes. On mobile, the sidebar is hidden by default and
toggled via a hamburger button.

-   Sidebar width: 256px on desktop, off-canvas on mobile

-   Uses CSS transitions for smooth sidebar open/close

-   Passes isSidebarOpen + toggle function down via props

-   Renders SessionCountdown component inside Navbar

**Sidebar.jsx**

Fixed left panel containing navigation links and branding. Active route
is highlighted via NavLink\'s isActive prop. On mobile, an overlay dims
the content area when the sidebar is open.

**Navbar.jsx**

Sticky top bar showing page title, session countdown timer, cart item
count badge, and logout button. The countdown updates every second via
useSession hook.

**3.3 Page Components**

  ---------------- ------------------------------------------------------
  **Page**         **Responsibilities**

  Register.jsx     Controlled form with validation, writes user to
                   localStorage, redirects to /login

  Login.jsx        Validates against stored user, creates session object
                   with expiry, dispatches to auth slice

  Products.jsx     Fetches from API on mount, renders ProductCard grid,
                   shows skeleton on load

  Cart.jsx         Reads from cartSlice, shows CartItem rows, calculates
                   totals, handles empty state

  Profile.jsx      Reads from profileSlice, toggles between view/edit
                   modes, persists to localStorage
  ---------------- ------------------------------------------------------

**3.4 UI Primitive Components**

All reusable UI building blocks live in src/components/ui/. They accept
minimal props and rely on Tailwind classes for styling. This prevents
style duplication and ensures visual consistency across the app.

-   Button.jsx --- variants: primary, secondary, danger, ghost; sizes:
    sm, md, lg

-   Input.jsx --- label, error state, helper text, controlled +
    uncontrolled support

-   Card.jsx --- base wrapper with rounded-2xl, shadow-sm,
    hover:shadow-md transition

-   Badge.jsx --- numeric badge for cart count, status labels

-   Skeleton.jsx --- animated pulse blocks for product card loading
    states

-   EmptyState.jsx --- icon + heading + subtext for empty cart and no
    products

**4. State Management (Redux Toolkit)**

Global state is managed by Redux Toolkit across four slices. Each slice
owns a clearly scoped domain. Side effects like localStorage
reads/writes happen inside slice reducers or custom hooks, not inside
components.

**4.1 authSlice.js**

  ---------------------- ------------------------------------------------
  **State Field**        **Description**

  user                   { name, email } or null

  isAuthenticated        boolean derived from session validity

  sessionExpiry          Unix timestamp (Date.now() + 300000)

  error                  Login error message string or null
  ---------------------- ------------------------------------------------

Actions: login(credentials), register(userData), logout(),
refreshSession(), clearError()

**4.2 productsSlice.js**

  ---------------------- ------------------------------------------------
  **State Field**        **Description**

  items                  Array of product objects from API

  status                 \'idle\' \| \'loading\' \| \'succeeded\' \|
                         \'failed\'

  error                  API error message or null
  ---------------------- ------------------------------------------------

Uses createAsyncThunk for fetchProducts(). This integrates cleanly with
loading/error status in the slice and avoids manual loading state
management in components.

**4.3 cartSlice.js**

  ---------------------- ------------------------------------------------
  **State Field**        **Description**

  items                  Array of { \...product, quantity }

  totalItems             Computed count of all item quantities

  totalPrice             Computed sum of price \* quantity for all items
  ---------------------- ------------------------------------------------

Actions: addToCart(product), removeFromCart(id), increaseQuantity(id),
decreaseQuantity(id), clearCart()

Duplicate prevention: addToCart checks if item.id already exists in
items array. If yes, it calls increaseQuantity instead of pushing a new
item. This logic lives entirely in the reducer.

**4.4 profileSlice.js**

  ---------------------- ------------------------------------------------
  **State Field**        **Description**

  name                   User display name

  email                  User email address

  isEditing              Boolean toggle for edit mode
  ---------------------- ------------------------------------------------

Actions: updateProfile({ name, email, password }), toggleEditMode()

On updateProfile, the reducer simultaneously updates Redux state and
calls the storage utility to persist changes to localStorage. This
ensures UI and storage are always in sync after a single dispatch.

**5. Session Logic**

Session management is the most critical piece of the auth system. The
implementation uses a combination of a utility module, a Redux slice,
and a dedicated custom hook to cover all expiry edge cases.

**5.1 Session Object Structure**

> // Stored in localStorage under key: \'chaincart_session\'
>
> {
>
> userId: \'email@example.com\',
>
> createdAt: 1709000000000, // Date.now() at login
>
> expiresAt: 1709000300000, // createdAt + 300000 (5 min)
>
> }

**5.2 Session Utilities (utils/session.js)**

  ------------------------ ----------------------------------------------
  **Function**             **Behavior**

  createSession(email)     Creates + stores session, returns object

  getSession()             Reads from localStorage, returns object or
                           null

  isSessionValid()         Returns true if expiresAt \> Date.now()

  clearSession()           Removes session from localStorage

  getRemainingTime()       Returns seconds remaining (0 if expired)
  ------------------------ ----------------------------------------------

**5.3 useSession Hook**

This hook is mounted once inside DashboardLayout. It sets up a
setInterval that fires every second, checks session validity, and
dispatches logout() if expired. It also provides the countdown display
value.

> const useSession = () =\> {
>
> const dispatch = useDispatch();
>
> const \[remaining, setRemaining\] = useState(getRemainingTime());
>
> useEffect(() =\> {
>
> const timer = setInterval(() =\> {
>
> const secs = getRemainingTime();
>
> setRemaining(secs);
>
> if (secs \<= 0) {
>
> dispatch(logout());
>
> clearSession();
>
> }
>
> }, 1000);
>
> return () =\> clearInterval(timer); // cleanup on unmount
>
> }, \[dispatch\]);
>
> return { remaining, formattedTime: formatSeconds(remaining) };
>
> };

**5.4 Session Check Points**

The session is validated at three points in the application lifecycle to
prevent unauthorized access even if the timer is bypassed:

-   App Load --- main.jsx calls isSessionValid() before rendering. If
    invalid, store is initialized with isAuthenticated: false

-   Route Change --- ProtectedRoute calls isSessionValid() on every
    render. Redirects to /login if expired

-   Page Refresh --- authSlice initializer reads localStorage and checks
    expiry during store hydration

**6. UI Layout & Wireframe Structure**

**6.1 Authentication Pages (Login / Register)**

Centered card layout with a split design: left panel shows the brand
illustration/gradient, right panel hosts the form. On mobile, the
illustration collapses and only the form is shown.

+-----------------------------------------------------------------------+
| **AUTH PAGE WIREFRAME**                                               |
|                                                                       |
| ┌──────────────────────────────────────────────────────────┐          |
|                                                                       |
| │ \[Brand Gradient Panel\] │ ChainCart │                              |
|                                                                       |
| │ Logo + tagline │ Email \_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_ │ |
|                                                                       |
| │ Illustration / pattern │ Password                                   |
| \_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_ │                                |
|                                                                       |
| │ (hidden on mobile) │ \[ Sign In Button \] │                         |
|                                                                       |
| │ │ Don\'t have an account? │                                         |
|                                                                       |
| └──────────────────────────────────────────────────────────┘          |
+-----------------------------------------------------------------------+

**6.2 Dashboard Layout**

+-----------------------------------------------------------------------+
| **DASHBOARD WIREFRAME**                                               |
|                                                                       |
| ┌──────────┐ ┌──────────────────────────────────────────────┐         |
|                                                                       |
| │ SIDEBAR │ │ NAVBAR: Page Title Timer: 04:32 \[Cart 3\] \[Logout\] │ |
|                                                                       |
| │ Logo │ ├──────────────────────────────────────────────┤             |
|                                                                       |
| │ │ │ │                                                               |
|                                                                       |
| │ Products │ │ MAIN CONTENT AREA (outlet) │                           |
|                                                                       |
| │ Cart \[3\] │ │ Renders Products / Cart / Profile │                  |
|                                                                       |
| │ Profile │ │ │                                                       |
|                                                                       |
| │ Logout │ │ │                                                        |
|                                                                       |
| └──────────┘ └──────────────────────────────────────────────┘         |
+-----------------------------------------------------------------------+

**6.3 Products Grid**

Responsive CSS grid with 1 column on mobile, 2 on tablet, 3 on desktop,
4 on large screens. Each ProductCard has an image area, title truncated
to 2 lines, price in accent color, and an Add to Cart button.

**6.4 Cart Page**

Two-column layout on desktop (cart items left, order summary right).
Single column on mobile. Each row shows product image thumbnail, name,
unit price, quantity controls, and remove button. The summary card shows
subtotal, fixed shipping, and total.

**6.5 Profile Page**

Centered single-column card. View mode shows avatar initials, name, and
email as read-only text. Edit mode replaces text with Input fields. A
single save/cancel button pair controls the mode toggle.

**7. Styling System**

**7.1 Design Principles**

-   Clean SaaS aesthetic --- white backgrounds, subtle shadows, blue
    brand accents

-   Rounded-2xl cards throughout --- no harsh square corners

-   Minimal visual noise --- borders only where they add structure

-   Typography-first hierarchy --- size and weight carry meaning, not
    decoration

-   Hover states on all interactive elements --- smooth 150ms
    transitions

**7.2 Color Tokens**

  ---------------------- ---------------------- -------------------------
  **Token**              **Tailwind Class**     **Usage**

  Brand Blue             bg-blue-900 /          Sidebar, headings,
                         text-blue-900          primary CTA

  Accent Blue            bg-blue-500 /          Links, badges, active
                         text-blue-500          states

  Light Blue             bg-blue-50 /           Card backgrounds, hover
                         bg-blue-100            fills

  Neutral Gray           text-gray-500 /        Body text, borders,
                         bg-gray-50             backgrounds

  Dark                   text-gray-900          Headings, primary text

  White                  bg-white               Cards, panels, modals

  Red                    text-red-500 /         Errors, delete actions
                         bg-red-50              

  Green                  text-green-500         Success states
  ---------------------- ---------------------- -------------------------

**7.3 Typography Scale**

  ---------------------- ---------------------- -------------------------
  **Element**            **Classes**            **Notes**

  Page Title             text-2xl font-bold     Dashboard section headers

  Card Title             text-lg font-semibold  Product name, section
                                                names

  Body                   text-sm text-gray-700  Descriptions, paragraph
                                                text

  Label                  text-xs font-medium    Form labels, nav items
                         text-gray-500          

  Price                  text-xl font-bold      Product + cart pricing
                         text-blue-600          

  Countdown              font-mono text-sm      Session timer in Navbar
  ---------------------- ---------------------- -------------------------

**7.4 Component Class Patterns**

**Primary Button:**

> className=\"bg-blue-600 hover:bg-blue-700 text-white font-medium px-4
> py-2
>
> rounded-xl transition-colors duration-150 disabled:opacity-50\"

**Card Wrapper:**

> className=\"bg-white rounded-2xl shadow-sm hover:shadow-md
> transition-shadow
>
> duration-200 border border-gray-100 p-5\"

**Input Field:**

> className=\"w-full border border-gray-200 rounded-xl px-3 py-2 text-sm
>
> focus:outline-none focus:ring-2 focus:ring-blue-500\"

**Sidebar Nav Link (active):**

> className=\"flex items-center gap-3 px-3 py-2 rounded-xl bg-blue-50
>
> text-blue-700 font-medium text-sm\"

**Skeleton Block:**

> className=\"bg-gray-100 rounded-xl animate-pulse\"

**8. Performance Considerations**

**8.1 Preventing Unnecessary Re-renders**

-   Use React.memo on ProductCard --- prevents re-render on cart state
    change

-   Use useMemo for cart totals computation in Cart.jsx

-   Selectors with useSelector should be as specific as possible (select
    items, not entire cart slice)

-   useCallback on event handlers passed down as props (addToCart,
    remove, quantity change)

**8.2 API & Data**

-   fetchProducts uses createAsyncThunk with a status flag to prevent
    duplicate API calls

-   Fetch is triggered only once on mount (check status === \'idle\'
    before dispatching)

-   API errors are caught inside thunk and stored in productsSlice.error
    for UI display

-   No product data is stored in localStorage --- always fresh from API
    on session start

**8.3 Session Timer Efficiency**

-   Single setInterval in useSession running at 1 second resolution

-   Interval clears on component unmount via useEffect cleanup

-   No global polling --- timer only active while DashboardLayout is
    mounted

**8.4 Bundle Size**

-   No icon library beyond Heroicons (CDN or inline SVG to avoid large
    bundles)

-   Tailwind CSS purges unused classes in production build automatically

-   Redux Toolkit is tree-shakeable; only used slice actions are bundled

**9. Custom Hooks Reference**

  ---------------------- --------------------------- -------------------------
  **Hook**               **Returns**                 **Used In**

  useAuth()              { user, isAuthenticated,    Login, Register,
                         login, logout, register,    ProtectedRoute
                         error }                     

  useSession()           { remaining, formattedTime, DashboardLayout, Navbar
                         isExpired }                 

  useCart()              { items, total, totalItems, Products, Cart, Navbar
                         addItem, removeItem,        
                         updateQty }                 

  useLocalStorage(key)   { value, setValue,          authSlice init,
                         removeValue }               profileSlice
  ---------------------- --------------------------- -------------------------

**10. Implementation Checklist**

Use this checklist to track progress during development. Each item maps
to a specific requirement from the PRD and MVP documents.

**Phase 1: Project Setup**

-   Scaffold with: npm create vite@latest chaincart \-- \--template
    react

-   Install: react-router-dom, \@reduxjs/toolkit, react-redux

-   Configure Tailwind CSS with PostCSS

-   Create folder structure as per Section 2

-   Configure Redux store and wrap App in Provider

**Phase 2: Authentication**

-   Implement utils/session.js with all 5 utility functions

-   Build authSlice with login, logout, register actions

-   Create Register page with validation

-   Create Login page with localStorage validation

-   Implement ProtectedRoute guard

-   Add App.jsx routing with redirect logic

**Phase 3: Layout**

-   Build DashboardLayout with sidebar + navbar structure

-   Build Sidebar with NavLink highlighting

-   Build Navbar with session countdown and cart badge

-   Implement useSession hook with setInterval

-   Make layout mobile-responsive with hamburger toggle

**Phase 4: Products**

-   Create productsSlice with createAsyncThunk for API fetch

-   Build Products page with grid layout

-   Build ProductCard with image, title, price, add button

-   Implement Skeleton component for loading state

-   Implement error state UI

**Phase 5: Cart**

-   Build cartSlice with all 5 actions (add, remove, increase, decrease,
    clear)

-   Implement duplicate prevention in addToCart reducer

-   Build Cart page with item list and order summary

-   Implement EmptyState component

-   Verify subtotal and total calculations

**Phase 6: Profile**

-   Build profileSlice initialized from localStorage

-   Build Profile page with view/edit toggle

-   Implement updateProfile with localStorage persistence

-   Add password change with current password confirmation

**Phase 7: Polish & Deploy**

-   Audit all routes for session expiry edge cases

-   Test mobile responsiveness at 375px, 768px, 1280px breakpoints

-   Remove all console.log statements

-   Verify no prop-types warnings in console

-   Write README with setup instructions

-   Deploy to Vercel and verify production build

**11. API Integration**

**Recommended: FakeStore API**

  ---------- ------------------------------------------------------------
  **Base     https://fakestoreapi.com
  URL**      

  ---------- ------------------------------------------------------------

  ------------ ------------------------------------------------------------
  **Products   GET /products (returns 20 products)
  Endpoint**   

  ------------ ------------------------------------------------------------

  ---------- ------------------------------------------------------------
  **Rate     None --- free public API
  Limit**    

  ---------- ------------------------------------------------------------

  ------------ ------------------------------------------------------------
  **Response   id, title, price, description, category, image, rating
  Fields**     

  ------------ ------------------------------------------------------------

The fetch is triggered via createAsyncThunk in productsSlice. The
component checks status before dispatching to avoid redundant calls.
Error handling covers both network failures and non-200 responses.

Alternative: DummyJSON (https://dummyjson.com/products) can be used if
FakeStore is unavailable. Response shape differs slightly --- thumbnail
instead of image, but the same pattern applies.

**12. Deployment**

  --------------------- -------------------------------------------------
  **Step**              **Action**

  1\. GitHub Repo       Push code to public GitHub repository with clean
                        commit history

  2\. Vercel Connect    Import GitHub repo in Vercel dashboard

  3\. Build Settings    Framework: Vite \| Build: npm run build \|
                        Output: dist

  4\. Environment       No env vars needed (no backend, no API keys)

  5\. SPA Routing       Add vercel.json with rewrite rule: /\* →
                        /index.html

  6\. Test Deploy       Verify all routes, session expiry, and cart work
                        on production URL
  --------------------- -------------------------------------------------

The vercel.json rewrite is critical for React Router to handle
client-side routing on Vercel. Without it, refreshing any route other
than / returns a 404.

**Document Summary**

This design document provides Antigravity with everything needed to
implement ChainCart from scratch to production deployment. The
architecture prioritizes clarity, scalability, and strict adherence to
the PRD requirements.

Key decisions made in this design:

-   Redux Toolkit over Context API --- as required by the PRD, and
    superior for cart/auth cross-cutting state

-   Feature-first folder structure --- each domain is self-contained and
    independently extensible

-   localStorage-only persistence --- no backend, no 3rd party auth,
    fully self-contained

-   Single session hook --- all timer logic isolated, no interval leaks

-   Tailwind utility classes exclusively --- no custom CSS files,
    consistent with PRD requirements

*Prepared by Senior Frontend Architect · Antigravity · February 2026*
