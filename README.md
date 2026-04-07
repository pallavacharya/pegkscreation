# PegksCreation

PegksCreation is a React + Vite web app for browsing and saving architectural 3D model concepts.

## 🚀 Overview

This project is built as a modern front-end experience using React, Vite, and client-side routing. It features a searchable model library, category filters, a favorites system, and a dedicated 3D visualizer page.

## ✨ Features

- Responsive landing page with highlighted benefits
- Explore page with search and category filters
- Favorites saved locally in browser storage
- Featured gallery page with mock architectural models
- Saved models page with a personal collection
- Full-screen embedded 3D walkthrough via Sketchfab
- Navigation using `react-router-dom`
- Reusable UI components for cards, search, and navbar

## 📁 Project Structure

- `src/App.jsx` — application routing and layout
- `src/components/Navbar.jsx` — app navigation
- `src/components/SearchBar.jsx` — search component
- `src/components/Card.jsx` — model preview card
- `src/pages/Home.jsx` — landing page
- `src/pages/Explore.jsx` — model exploration page
- `src/pages/Gallery.jsx` — featured gallery
- `src/pages/Saved.jsx` — saved models collection
- `src/pages/Profile.jsx` — profile placeholder
- `src/pages/Auth.jsx` — sign-in landing page
- `src/pages/Visualizer.jsx` — embedded 3D viewer
- `src/mockData.js` — mock data for model listings

## 🧰 Technologies

- React 19
- Vite
- React Router DOM
- Lucide React icons
- @splinetool/react-spline (installed dependency)
- ESLint

## ⚡ Available Scripts

In the project directory, run:

### `npm install`
Install dependencies.

### `npm run dev`
Start the development server.

### `npm run build`
Build the app for production.

### `npm run preview`
Preview the production build.

### `npm run lint`
Run ESLint.

## 🚧 Getting Started

1. Clone the repository.
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start development mode:
   ```bash
   npm run dev
   ```
4. Open the local URL shown in the terminal.

## 🧭 App Pages

- `/` — Home
- `/explore` — Explore models with search and filters
- `/gallery` — Featured model gallery
- `/saved` — Saved favorites
- `/profile` — Profile page
- `/auth` — Authentication page
- `/visualizer` — Full-screen 3D experience

## 💡 Notes

- Favorites persist using `localStorage` under `savedModels`.
- The visualizer page embeds a Sketchfab model via iframe.

## 📌 Customization Ideas

- Replace mock data with a backend API
- Add user authentication and account management
- Expand filters by location, price, and room type
- Improve model detail pages and 3D viewer controls

## 📄 License

This project has no license configured. Add a LICENSE file if you want to publish it publicly.
