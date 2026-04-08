# 🗓️ Aesthetic Calendar

A visually striking, fully responsive React calendar application built with modern web technologies. This project features robust date picking, drag-to-select range selection, dark-mode support, and native integration for Indian Public Holidays with intelligent tooltips and UI highlights.

## ✨ Key Features

- **Date Range Selection**: Click and drag to smoothly select dates with connected pill-shaped highlights.
- **Holiday System**: Integrated with the Nager.Date API and fallback strategies to intelligently detect and highlight major Indian Public Holidays effortlessly across any selected year.
- **Dynamic Theming**: First-class support for dark and light modes with seamless smooth transitions.
- **Adaptive UI**: Fully responsive layouts leveraging Tailwind CSS for mobile, tablet, and desktop viewing.
- **Date Management**: Utilizing `date-fns` for accurate and un-opinionated manipulation of calendars, constraints, and localized week starts (Monday-based).

## 💻 Tech Stack

- **Framework**: [React.js](https://react.dev/) + [Vite](https://vitejs.dev/)
- **Styling**: [Tailwind CSS](https://tailwindcss.com/)
- **Date Utilities**: [date-fns](https://date-fns.org/)
- **Class Merging**: `clsx` & `tailwind-merge` (for seamless conditional rendering)

## 🚀 Getting Started

To get a local copy up and running, follow these simple steps.

### Prerequisites

You need Node.js installed on your system. You can download it from [nodejs.org](https://nodejs.org/).

### Installation

1. Clone the repository (or download the source code):
   ```bash
   git clone <repository-url>
   ```

2. Navigate into the project directory:
   ```bash
   cd Aesthetic_Calendar
   ```

3. Install the dependencies via npm (or your preferred package manager):
   ```bash
   npm install
   ```

### Running Locally

To start the local development server:

```bash
npm run dev
```

The application will typically be served at `http://localhost:5173`. Open this URL in your web browser to view the application in action. The development server supports Hot Module Replacement (HMR) for instant feedback while developing.

### Building for Production

When you are ready to deploy your application to a production environment, run:

```bash
npm run build
```

This command will bundle the application and place optimized static assets into the `dist/` directory, ready to be hosted on any static site hosting provider (like Vercel, Netlify, or GitHub Pages).

## 🛠️ Code Structure

- `/src/components` - Core React components such as `MonthGrid`, `CalendarWidget`, and `HolidayLabel`.
- `/src/hooks` - Custom React hooks including `useHolidays` for API/mock fetching.
- `/src/utils.js` - Utility functions holding `twMerge` wrapper utilities (`cn`).

## 📄 License & Usage
This project template is open-source and free for development and demonstration purposes.
