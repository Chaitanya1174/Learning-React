# How to Install React + Vite

A quick, step-by-step guide to creating a new **React** project using **Vite**.

---

## Prerequisites

Make sure you have **Node.js** installed on your system. Check in your terminal:

```bash
node -v
npm -v
```

*(If both show version numbers, you're ready to go.)*

---

## Step 1: Create a New Vite + React Project

Open your terminal in the folder where you want your project and run:

```bash
npm create vite@latest my-react-app -- --template react
```

* Replace `my-react-app` with your preferred project name.
* You can also run `npm create vite@latest` and follow the interactive prompts:
  1. **Project name:** `my-react-app`
  2. **Select a framework:** `React`
  3. **Select a variant:** `JavaScript` (or `TypeScript`)

---

## Step 2: Move Into the Project Folder

```bash
cd my-react-app
```

---

## Step 3: Install Dependencies

```bash
npm install
```

This downloads React, Vite, and all required packages into `node_modules/`.

---

## Step 4: Start the Development Server

```bash
npm run dev
```

* Your terminal will show a local URL (usually `http://localhost:5173`).
* `Ctrl + Click` the link (or open it in your browser) to see your running React app.
* To stop the server, press `Ctrl + C` in the terminal.

---

## Optional: Add Tailwind CSS (Vite Plugin)

1. **Install Tailwind CSS:**
   ```bash
   npm install tailwindcss @tailwindcss/vite
   ```

2. **Add the plugin in `vite.config.js`:**
   ```js
   import { defineConfig } from 'vite'
   import react from '@vitejs/plugin-react'
   import tailwindcss from '@tailwindcss/vite'

   export default defineConfig({
     plugins: [react(), tailwindcss()],
   })
   ```

3. **Import Tailwind in `src/index.css`:**
   ```css
   @import "tailwindcss";
   ```

4. **Restart the dev server:**
   ```bash
   npm run dev
   ```

---

## Quick Command Cheat Sheet

| Command | What it does |
| :--- | :--- |
| `npm create vite@latest app-name -- --template react` | Creates a new React + Vite project |
| `cd app-name` | Enters the project directory |
| `npm install` | Installs project dependencies |
| `npm run dev` | Starts the local development server |
| `npm run build` | Builds the app for production |