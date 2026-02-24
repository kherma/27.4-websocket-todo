# WebSocket ToDo App

## Project Description
This project is a real-time ToDo application built with:
- `Express` + `Socket.IO` on the backend
- `React` (Create React App) + `socket.io-client` on the frontend

Users can add, remove, and edit tasks. Changes are synchronized across connected clients in real time through WebSocket events.

## How to Run
### 1. Install dependencies
From the project root:

```bash
yarn
cd client && yarn
```

### 2. Start backend server
From the project root:

```bash
yarn start
```

The backend runs on `http://localhost:8000`.

### 3. Start frontend app
In a second terminal:

```bash
cd client
yarn start
```

The frontend runs on `http://localhost:3000`.

### 4. Use the app
Open `http://localhost:3000` in your browser.

For real-time sync testing, open the app in multiple browser tabs/windows.
