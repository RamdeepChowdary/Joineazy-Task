# Joineazy Frontend - Assignment & Review Dashboard

This is a frontend-only React project scaffold for the Joineazy intern task.
It uses React + Tailwind CSS and simulates backend data using `localStorage`.

## Quick start

1. Install dependencies:
   ```
   npm install
   ```

2. Start dev server:
   ```
   npm start
   ```

3. Build for production:
   ```
   npm run build
   ```

## Project structure (key files)

- `src/`
  - `index.js` - app entry
  - `index.css` - Tailwind + base styles
  - `App.jsx` - routes + role switch
  - `data/mockData.js` - simulated users & assignments
  - `pages/` - `LoginPage`, `StudentDashboard`, `AdminDashboard`
  - `components/` - `Navbar`, `AssignmentCard`, `ProgressBar`, `ConfirmDialog`

## Notes

- The app stores assignments in `localStorage` under key `joineazy_assignments`.
- Role switching is available from the Login page.
- No backend required.
