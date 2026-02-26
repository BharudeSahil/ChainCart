# ChainCart -- Minimum Viable Product (MVP) Document

## 1. MVP Goal

Deliver all mandatory requirements of the assignment with a fully
working, responsive, and production-ready React application.

------------------------------------------------------------------------

## 2. MVP Feature Checklist

### Authentication

-   Register (Name, Email, Password)
-   Store user in localStorage
-   Login validation
-   5-minute session expiry
-   Auto logout after expiry
-   Protected routes

------------------------------------------------------------------------

### Dashboard

-   Sidebar layout
-   Navbar
-   Session countdown display
-   Logout functionality

------------------------------------------------------------------------

### Products

-   Fetch from public API
-   Loading state
-   Error handling
-   Responsive product grid
-   Add to cart functionality

------------------------------------------------------------------------

### Cart

-   Add item
-   Prevent duplicates
-   Increase quantity
-   Decrease quantity
-   Remove item
-   Subtotal calculation
-   Total cart calculation
-   Empty cart state UI

------------------------------------------------------------------------

### Profile

-   View user details
-   Edit name
-   Edit email
-   Edit password
-   Persist changes in localStorage

------------------------------------------------------------------------

## 3. Non-Negotiable Requirements

-   Fully responsive (mobile-first)
-   Tailwind CSS utility classes only
-   Clean folder structure
-   No backend
-   No custom API
-   No unauthorized route access

------------------------------------------------------------------------

## 4. Success Criteria

The MVP is considered complete when:

-   All protected routes work correctly
-   Session expires automatically after 5 minutes
-   Cart logic works without bugs
-   No console errors
-   UI is clean and modern
-   Application deploys successfully

------------------------------------------------------------------------

## 5. Future Enhancements

-   Dark mode toggle
-   Toast notifications
-   Product filtering
-   Better animations
-   UI polish improvements
