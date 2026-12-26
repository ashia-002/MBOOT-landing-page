# MBOOT React + Node.js project — VS Code setup

## 1. Prerequisites

Install:
- Node.js **20 LTS or newer** (includes npm)
- Visual Studio Code
- A modern browser (Chrome, Edge or Firefox)

Check installation in the VS Code terminal:

```bash
node --version
npm --version
```

## 2. Open the project

1. Extract the ZIP file.
2. In VS Code choose **File → Open Folder**.
3. Select the extracted `MBOOT-React-Node-Project` folder.
4. Open **Terminal → New Terminal**.

## 3. Install all dependencies

Run once from the project root (the folder containing `package.json`):

```bash
npm install
```

This installs React, React DOM, Vite, Express, CORS, Lucide package support and the development runner. Tailwind CSS and Lucide icons are currently loaded from their existing CDN links to preserve the original page styling and icon behavior. An internet connection is therefore needed for those CDN assets and Google Fonts.

## 4. Start the frontend and backend

```bash
npm run dev
```

This starts both services:
- React/Vite frontend: **http://localhost:5173**
- Node/Express API: **http://localhost:5000**
- API health check: **http://localhost:5000/api/health**

Open the frontend URL in your browser. Keep the terminal running while developing.

## 5. Useful commands

```bash
npm run dev           # Start React and Node API together
npm run dev:client    # Start only the React/Vite frontend
npm run dev:server    # Start only the Node API with watch mode
npm run build         # Create production frontend build in dist/
npm run preview       # Preview the production frontend build
npm run start:server  # Start the Node API without watch mode
```

## 6. Project structure

```text
MBOOT-React-Node-Project/
├── figure/                  # Image source folder + image placement guide
├── public/
│   └── legacy.js            # Existing landing-page interactions and demo data
├── server/
│   └── index.js             # Node.js / Express API entry point
├── src/
│   ├── components/          # Reusable UI components
│   │   └── LegacyLandingPage.jsx
│   ├── pages/               # Page-level components
│   │   └── HomePage.jsx
│   ├── styles/
│   │   └── global.css       # Original landing-page styles
│   ├── App.jsx
│   └── main.jsx
├── index.html
├── package.json
└── vite.config.js
```

## 7. Where to edit

- **Page structure/content:** `src/pages/HomePage.jsx` and `src/components/LegacyLandingPage.jsx`. The original HTML is preserved as a markup template inside the landing-page component to avoid changing the approved design during the framework migration.
- **Existing interactions, translations, demo data and feature inventory:** `public/legacy.js`.
- **CSS:** `src/styles/global.css`.
- **Images:** follow `figure/README.md`. Put images directly in the root `figure/` folder and reference them as `/figure/file-name.webp`. Vite copies them into `public/figure/` automatically when the dev server starts and before a production build. Restart the dev server after adding new images.
- **Backend endpoints:** `server/index.js`.

## 8. Notes

- The backend currently provides a small health-check endpoint; it is a starter Node API, not a connected production backend.
- The landing page's original interactive demo and modal behavior are retained through the existing browser-side script.
- The legacy markup uses inline `onclick` handlers. These are intentionally retained in this migration so the current UI behavior is not silently removed. As the project evolves, migrate those handlers into React state and component callbacks incrementally.
- The page uses Tailwind's CDN build at present. For a production deployment, install and configure Tailwind locally and remove the CDN script after verifying the generated styles.
