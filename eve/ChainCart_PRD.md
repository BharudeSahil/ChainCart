# ChainCart -- Product Requirements Document (PRD)

## 1. Project Overview

ChainCart is an Authentication-Based E-Commerce Dashboard built using
React. The application requires users to register and log in before
accessing any feature. No backend or custom API is allowed. All data
must be handled using localStorage and a public product API.

------------------------------------------------------------------------

## 2. Objective

Build a fully responsive E-Commerce web application where users can:

-   Register and Login
-   Access protected routes
-   Browse products from a public API
-   Add and manage cart items
-   Edit user profile
-   Experience session expiration after 5 minutes

------------------------------------------------------------------------

## 3. Tech Stack (Mandatory)

-   React (Vite)
-   React Router
-   Redux Toolkit (Global State)
-   Tailwind CSS (Utility classes only)
-   Public Product API (FakeStore API or DummyJSON)
-   No Backend / No Custom API

------------------------------------------------------------------------

## 4. Functional Requirements

### 4.1 Authentication Module

#### Registration

-   Fields: Name, Email, Password
-   Store user data in localStorage
-   Redirect to login after successful registration

#### Login

-   Validate email and password from localStorage
-   On success:
    -   Create session object
    -   Set expiry time (5 minutes)
    -   Redirect to Dashboard
-   On failure:
    -   Display error message

#### Session Management

-   Session valid for 5 minutes
-   Auto logout after expiration
-   Session checked on:
    -   Page refresh
    -   Route change
    -   App load

------------------------------------------------------------------------

### 4.2 Protected Routes

-   Users cannot access dashboard, products, cart, or profile without
    login
-   Redirect unauthorized users to login page

------------------------------------------------------------------------

### 4.3 Dashboard Layout

-   Sidebar navigation
-   Top Navbar
-   Session countdown display
-   Navigation links:
    -   Products
    -   Cart
    -   Profile
    -   Logout

Fully responsive across mobile, tablet, and desktop.

------------------------------------------------------------------------

### 4.4 Product Module

-   Fetch products from public API
-   Display loading skeleton
-   Handle API errors
-   Responsive grid layout
-   Product Card must display:
    -   Image
    -   Title
    -   Price
    -   Add to Cart button

------------------------------------------------------------------------

### 4.5 Cart Module

-   Add product to cart
-   Prevent duplicate items
-   Increase / Decrease quantity
-   Remove item
-   Display:
    -   Item subtotal
    -   Total cart amount
-   Show empty state when cart is empty

------------------------------------------------------------------------

### 4.6 Profile Module

-   View user details
-   Edit name, email, password
-   Persist changes in localStorage

------------------------------------------------------------------------

## 5. UI / UX Requirements

-   Clean modern SaaS dashboard design
-   Tailwind utility classes only
-   Rounded-2xl cards
-   Soft shadows
-   Proper spacing & typography
-   Smooth hover animations
-   Loading indicators & empty states
-   Fully responsive layout

------------------------------------------------------------------------

## 6. Code Quality Guidelines

-   Clean folder structure
-   Reusable components
-   Custom hooks (useAuth, useSession, useCart)
-   Avoid unnecessary re-renders
-   Proper separation of logic and UI

------------------------------------------------------------------------

## 7. Bonus Features (Optional)

-   Dark / Light Mode
-   Toast Notifications
-   Infinite Scroll
-   Product Search / Filter
-   Persist login on refresh

------------------------------------------------------------------------

## 8. Deployment

-   Deploy on Vercel
-   Provide GitHub repository link
-   Clean README with setup instructions
