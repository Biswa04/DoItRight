# DoItRight – Your Daily Task Planner

DoItRight is a responsive Todo List application built with React and Tailwind CSS. It helps users organize and manage their daily tasks with a simple and user-friendly interface.

## Live Demo

**[Visit DoItRight](https://biswa04.github.io/DoItRight/)**

## Features

- **Add Tasks:** Easily add new tasks to your daily list.
- **Edit Tasks:** Update existing tasks whenever needed.
- **Delete Tasks:** Remove tasks that are no longer required.
- **Mark as Completed:** Track completed and pending tasks.
- **Show/Hide Completed Tasks:** Toggle the visibility of finished tasks.
- **Local Storage:** Automatically save tasks in the browser so they remain available after refreshing or reopening the website.
- **Responsive Design:** Access the application across different screen sizes.

## Technologies Used

- React.js
- JavaScript (ES6+)
- Tailwind CSS
- Vite
- React Icons
- UUID
- Browser Local Storage
- Git & GitHub
- GitHub Actions
- GitHub Pages

## Getting Started

Follow these steps to run the project locally.

### 1. Clone the Repository

```bash
git clone https://github.com/Biswa04/DoItRight.git
```

### 2. Navigate to the Project Directory

```bash
cd DoItRight
```

### 3. Install Dependencies

```bash
npm install
```

### 4. Start the Development Server

```bash
npm run dev
```

Open the local URL displayed in your terminal to access the application.

## Production Build

To generate an optimized production build, run:

```bash
npm run build
```

The production-ready files will be generated inside the `dist` folder.

To preview the production build locally:

```bash
npm run preview
```

## Deployment

This project is deployed using **GitHub Pages** with **GitHub Actions**.

- The deployment workflow is configured in `.github/workflows/deploy.yml`.
- Whenever changes are pushed to the `main` branch, GitHub Actions automatically installs dependencies, builds the project, and deploys the generated `dist` folder.
- GitHub Pages hosts the deployed website.

**Live Website:** https://biswa04.github.io/DoItRight/

## Data Storage

DoItRight uses browser Local Storage to save tasks.

- Tasks are stored locally in the visitor's browser.
- No backend server or database is required.
- Tasks are not synchronized across different devices or browsers.
- Clearing browser storage may remove saved tasks.

## Project Purpose

This project was developed as a learning project to practice React.js, component-based development, state management, browser Local Storage, Tailwind CSS, and automated deployment using GitHub Actions.

## Author

**Biswadip Das** (GitHub Username: Biswa04)

---

*This project is created for educational and learning purposes.*
