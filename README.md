# User Management App — MERN Stack

A full-stack CRUD app built with MongoDB, Express, React (CRA), and Node.js using Ant Design for UI.

## Project Structure

```
crud/
├── backend/
│   ├── models/
│   │   └── User.js
│   ├── routes/
│   │   └── users.js
│   ├── server.js
│   └── package.json
└── frontend/
    ├── src/
    │   ├── App.js
    │   ├── App.css
    │   └── index.js
    └── package.json
```

## Prerequisites

- Node.js (v16+)
- MongoDB running locally on port `27017`

## Getting Started

### 1. Start MongoDB

Make sure your local MongoDB instance is running:
```bash
mongod
```

### 2. Run the Backend

```bash
cd backend
npm install       # (first time only)
npm run dev       # uses nodemon for hot reload
```
Server starts at: `http://localhost:5000`

### 3. Run the Frontend

```bash
cd frontend
npm install       # (first time only)
npm start
```
App opens at: `http://localhost:3000`

## API Endpoints

| Method | Endpoint          | Description     |
|--------|-------------------|-----------------|
| POST   | /api/users        | Create a user   |
| GET    | /api/users        | Get all users   |
| DELETE | /api/users/:id    | Delete a user   |

## Features

- Add users with Name, Email, Phone
- View all users in a paginated Ant Design table
- Delete users with confirmation dialog
- Success/error toast messages
