# Shelther Donation Management System

A full-stack web application for manage donations, built with React frontend and Node.js/Express backend

## Features

- Add new donations with donor information
- View donation history
- Edit and delete existing donations
- Support for multiple donation types (money, food, clothing, other)

## Quick Start

### Installation

1. Clone the repository:
```bash
git clone https://github.com/minhphung152/donation-system.git
cd donation-system
```

2. Install backend dependencies:
```bash
cd backend
npm install
```

3. Install frontend dependencies:
```bash
cd ../frontend
npm install
```

### Running the Application

1. Start the backend server:
```bash
cd backend
npm run dev
```

2. In a new terminal, start the frontend:
```bash
cd frontend
npm start
```

3. Open your browser to http://localhost:3000

## API Endpoints

| Method | Endpoint           | Description         |
|--------|--------------------|---------------------|
| GET    | /api/health        | Health check        |
| GET    | /api/donations     | Get all donations   |
| POST   | /api/donations     | Create new donation |
| PUT    | /api/donations/:id | Update donation     |
| DELETE | /api/donations/:id | Delete donation     |