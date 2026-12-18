![Expense Manager banner](docs/assets/banner.svg)

![Expense Manager screenshot](docs/assets/screenshot.png)

# Expense Manager

A personal finance dashboard for tracking income and expenses, calculating total balance and managing transactions in the browser — with a fintech-style summary view, filters and local persistence.

## Features

- "Your money, at a glance" dashboard with a dark balance hero and an SVG donut showing the percentage of income spent, computed from your real totals
- Income and expense stat cards with progress bars
- Add income/expense entries with a segmented control and inline validation
- Transaction list with All / Income / Expenses filters and an empty state
- Edit transactions in a polished modal; delete with confirmation
- Edits and deletions persist correctly to browser local storage
- Shared state management with React Context API
- Responsive Tailwind CSS interface with frosted navbar

## Tech stack

- React
- Vite
- Tailwind CSS
- React Context API
- SweetAlert2
- Browser local storage

## Getting started

```bash
git clone https://github.com/Vexora-Tech/Expense-Manager.git
cd Expense-Manager
npm install
npm run dev
```

## Available scripts

```bash
npm run dev      # Start the development server
npm run build    # Build for production
npm run preview  # Preview the production build
npm run lint     # Run ESLint
```

## Future improvements

- Categories and dates
- Monthly summaries and richer charts
- Search and sorting
- Export to CSV
- User accounts and cloud sync
- Tests and a live demo

## Author

Built by [Vansh Kumar](https://github.com/Vexora-Tech).
