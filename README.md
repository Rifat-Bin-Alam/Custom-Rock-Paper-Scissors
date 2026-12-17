# Custom Rock Paper Scissors

A single-player web game built with React, Vite, Tailwind CSS, Node.js, and Express. Customize the move list to any odd number of moves (3, 5, 7, and more), reorder moves with drag-and-drop to change the rules dynamically, and verify every round's fairness using HMAC-SHA256.

## Features

- **Instant Single-Player Gameplay**: No registration or login required. Starts with default moves (`Rock`, `Paper`, `Scissors`).
- **Dynamic N-Move Rules**: Supports any odd number of moves `>= 3`. Each move beats the next `(N - 1) / 2` moves in circular order and loses to the remaining moves.
- **Custom Settings Modal**:
  - Add moves with automatically generated meaningful names (never `Undefined` or `Untitled`).
  - Rename or remove any move.
  - Drag-and-drop reordering that dynamically updates who beats whom.
  - Live validation when the move count is even, below 3, empty, or duplicated.
- **Provable HMAC-SHA256 Fairness**:
  - Before you pick a move, the server chooses the computer's move using `crypto.randomInt`, generates a 256-bit random nonce, and sends `HMAC-SHA256(key = nonce, message = computerMove)`.
  - After you select your move, the server reveals its move and secret nonce without ever altering its choice.
  - The browser independently recomputes the HMAC using the Web Crypto API and displays **Verified** or **Verification Failed**.

## Technologies Used

- **Frontend**: React, Vite, JavaScript, Tailwind CSS, Web Crypto API
- **Backend**: Node.js, Express, Node.js `crypto`, CORS


## Installation

Make sure you have **Node.js 18+** and **npm** installed.

```bash
git clone https://github.com/Rifat-Bin-Alam/Custom-Rock-Paper-Scissors.git
cd Custom-Rock-Paper-Scissors
npm run install:all
```

## Local Development

Run the backend and frontend in two separate terminals:

**Terminal 1 — Start Express server (port `3001`):**

```bash
cd server
npm run dev
```

**Terminal 2 — Start Vite dev server (port `5173`):**

```bash
cd client
npm run dev
```

Open `http://localhost:5173` in your browser. Vite automatically proxies `/api` requests to `http://localhost:3001`.

### Run Production Build Locally

```bash
npm run build
npm start
```

Then open `http://localhost:3001`.

