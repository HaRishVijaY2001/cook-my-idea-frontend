# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.


# Cook My Idea — Frontend

The frontend is the user interface for Cook My Idea. Users can submit an idea, view its review, and revisit previous reviews.

## Tech stack

- React
- Vite
- JavaScript
- CSS

## Project structure

```text
frontend/
├── public/
│   ├── favicon.svg       # Browser tab icon
│   └── icons.svg         # Shared SVG icons
├── src/
│   ├── assets/           # Images and other imported assets
│   ├── components/
│   │   ├── Header.jsx       # App header and navigation
│   │   ├── HistoryPanel.jsx # Displays saved review history
│   │   ├── IdeaForm.jsx     # Form for entering an idea
│   │   ├── LoadingMessage.jsx # Loading state while a review is requested
│   │   ├── ReviewCard.jsx   # Displays the review result
│   │   └── ShareCard.jsx    # Presents a review for sharing
│   ├── utils/
│   │   ├── api.js         # Sends requests to the backend API
│   │   └── storage.js     # Saves and retrieves data in browser storage
│   ├── App.jsx            # Main app component and page-level behavior
│   ├── App.css            # App-specific styles
│   ├── index.css          # Global styles
│   └── main.jsx           # React app entry point
├── index.html              # HTML page Vite serves
├── package.json            # Dependencies and npm scripts
└── vite.config.js          # Vite development/build configuration

#### Run locally
## Install dependencies:

    npm install

## Start the development server:          
            
    npm run dev

Vite prints the local address in the terminal (typically http://localhost:5173).

## Build for production
       
    npm run build
  
## To preview the production build locally:

    npm run preview