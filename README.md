
# Food Delivery Monorepo

This workspace contains a full food delivery app split into three parts:

- `backend`: Node.js + Express API
- `fronted`: Customer-facing React app (Vite)
- `admin/admin`: Admin dashboard React app (Vite)

## Project Structure


```text
Food_Delivery/
├── README.md
├── backend/
│   ├── package.json
│   ├── server.js
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   └── uploads/
├── fronted/
│   ├── package.json
│   ├── vite.config.js
│   ├── public/
│   └── src/
│       ├── App.jsx
│       ├── Components/
│       │   ├── AppDownload/
│       │   ├── Exploremenu/
│       │   ├── FoodDisplay/
│       │   ├── Fooditem/
│       │   ├── Footer/
│       │   ├── Header/
│       │   ├── LoginPopup/
│       │   ├── Navbar/
│       │   └── Push/
│       ├── Context/
│       ├── Pages/
│       │   ├── Cart/
│       │   ├── Home/
│       │   ├── MyOrders/
│       │   ├── Placeorder/
│       │   └── Verify/
│       └── assets/
├── admin/
│   └── admin/
│       ├── package.json
│       ├── vite.config.js
│       ├── public/
│       └── src/
│           ├── App.jsx
│           ├── Components/
│           │   ├── Navbar/
│           │   ├── Sidebar/
│           │   └── Push/
│           ├── Pages/
│           │   ├── Add/
│           │   ├── List/
│           │   └── Orders/
│           └── assets/
```

## Prerequisites

- Node.js 18+ (recommended)
- npm 9+ (recommended)

## 1) Run Backend

```bash
cd backend
npm install
npm run server
```

Default entry point: `server.js`

## 2) Run Customer Frontend

```bash
cd fronted
npm install
npm run dev
```

Vite will print the local development URL in the terminal.

## 3) Run Admin Panel

```bash
cd admin/admin
npm install
npm run dev
```

## Build Commands

Customer frontend:

```bash
cd fronted
npm run build
```

Admin panel:

```bash
cd admin/admin
npm run build
```

## Notes

- Keep backend and frontend apps running in separate terminals.
- If environment variables are required, create a `.env` file in `backend/` and load values used by `server.js`.
