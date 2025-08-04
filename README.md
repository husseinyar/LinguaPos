# MarkPalace POS Prototype

This is a frontend prototype for MarkPalace, a multi-company Point of Sale platform inspired by Odoo's clean interface.

## Getting Started

First, run the development server:

```bash
npm run dev
```

Open [http://localhost:9002](http://localhost:9002) with your browser to see the result.

## Features

*   **Multi-Company Architecture**: The app is designed to support multiple companies. All data is mocked and segregated by company.
*   **Odoo-Inspired UI**: The interface uses a sidebar navigation and clean components, built with ShadCN UI and Tailwind CSS.
*   **Dashboard**: A summary page showing key metrics like today's sales and stock levels.
*   **Dark Mode**: A theme toggle is available in the sidebar.

## Switching Between Company Accounts

This prototype uses mock data and a simulated login flow. There are two ways to switch between company accounts:

1.  **On the Login Page**:
    *   Navigate to the root URL (`/`).
    *   Use the dropdown menu to select a company (e.g., "Nairobi Hardware", "Mombasa Fashion"). This will log you into that company's dashboard.
    *   Alternatively, you can enter a pre-configured email address for one of the users. Hint emails are provided on the login page. For example, `manager@nairobi.com`.

2.  **Logging Out**:
    *   Click the "Logout" button in the sidebar. This will clear the current session and redirect you back to the login page, where you can select a different company.

The current company context is stored in the browser's `localStorage`, so your session will persist across page reloads.
