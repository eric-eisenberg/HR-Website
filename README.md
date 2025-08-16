# HR Portal — React + Vite + Tailwind (Mock Auth)

A simple HR portal with Admin & Employee dashboards. Uses localStorage for auth/data.
Includes leave requests, service requests, onboarding checklists.

## Quick Start
```bash
npm install
npm run dev
```
Open the URL Vite prints (usually http://localhost:5173).

### Demo logins
- Admin — `admin@example.com` / `admin123`
- Employee — `john@example.com` / `john123`

## Build
```bash
npm run build
# production files in dist/
```

## Project Structure
```
src/
  components/
    AdminDashboard.jsx
    EmployeeDashboard.jsx
    Login.jsx
  data/
    store.js
  App.jsx
  main.jsx
  index.css
index.html
vite.config.js
tailwind.config.js
postcss.config.js
package.json
```

## License
MIT
