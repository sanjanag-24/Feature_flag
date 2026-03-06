# Feature Flag Management Platform

A simple Feature Flag Management Platform built with Node.js (Express) backend and React frontend. Manage your feature flags efficiently through a REST API and intuitive web UI.

## Overview

Feature flags (also known as feature toggles) allow you to:
- Enable/disable features without code deployment
- A/B test new features
- Gradually roll out features to users
- Quick rollback in case of issues

## Tech Stack

- **Backend**: Node.js with Express
- **Frontend**: React
- **Database**: PostgreSQL
- **API**: RESTful API

## Project Structure

```
feature-flags/
├── backend-node/                # Node.js/Express backend
│   ├── server.js               # Express server with all endpoints
│   ├── package.json            # NPM dependencies
│   └── .env.example            # Environment variables template
├── frontend-react/             # React frontend application
│   ├── src/
│   │   ├── App.js
│   │   ├── components/
│   │   │   └── FlagManager.js  # Flag management component
│   │   ├── services/
│   │   │   └── flag.js         # API service for flag calls
│   │   └── index.js
│   ├── package.json            # NPM dependencies
│   └── public/
├── docker-compose.yml          # Docker setup for PostgreSQL
└── README.md
```

## Prerequisites

- Node.js 18+ and npm 10+
- Docker & Docker Desktop
- PostgreSQL (via Docker) or local PostgreSQL 12+

## Installation & Setup

### 1. Start PostgreSQL Database

PostgreSQL runs in Docker. Make sure Docker Desktop is running first, then:

```powershell
docker-compose up
```

The database will start on `localhost:5432`. This creates the `flag` database automatically.

### 2. Backend Setup

Navigate to the backend directory and run:

```powershell
cd backend-node

# Install dependencies
npm install

# Start the server
npm start
```

The backend server will start on `http://localhost:8081`

**Environment Setup (Optional):**

Create a `.env` file in `backend-node/`:
```
DATABASE_URL=postgres://postgres:mysecretpassword@localhost:5432/flag
PORT=8081
```

### 3. Frontend Setup

Navigate to the frontend directory and run:

```powershell
cd frontend-react

# Install dependencies
npm install

# Start the development server
npm start
```

The frontend will open at `http://localhost:3000`

## API Endpoints

### Create a Flag
```
POST http://localhost:8081/flags
Content-Type: application/json

{
  "name": "new_dashboard"
}

Response: 201 Created
{
  "message": "flag created",
  "data": {
    "id": 1,
    "name": "new_dashboard"
  }
}
```

### List All Flags
```
GET http://localhost:8081/flags

Response: 200 OK
[
  {
    "id": 1,
    "name": "new_dashboard",
    "enabled": false
  },
  {
    "id": 2,
    "name": "beta_features",
    "enabled": true
  }
]
```

### Get Flag Status
```
GET http://localhost:8081/flags/:name

Response: 200 OK
{
  "name": "new_dashboard",
  "enabled": false
}
```

### Toggle Flag
```
PUT http://localhost:8081/flags/:name/toggle

Response: 200 OK
{
  "message": "toggled",
  "enabled": true
}
```

## Features

✅ **Create Feature Flags** - Easily create new flags with unique names
✅ **Enable/Disable Flags** - Toggle flags on/off with a single click
✅ **View Flag Status** - Check the status of individual flags via API or UI
✅ **Responsive UI** - Modern, clean React interface
✅ **Error Handling** - Comprehensive error messages and validation
✅ **REST API** - Easy integration with your applications
✅ **CORS Support** - Works seamlessly with different domains

## Usage

1. **Access the Web UI**: Open `http://localhost:3000` in your browser
2. **Create a Flag**: Enter a flag name and click "Create"
3. **Toggle a Flag**: Click the toggle switch on any flag to enable/disable it
4. **Monitor Changes**: Flags update in real-time with success/error messages
5. **Test via API**: Use Postman or curl to test endpoints

## Testing with Postman

### Create a Flag
- Method: `POST`
- URL: `http://localhost:8081/flags`
- Body (raw JSON):
```json
{
  "name": "my_feature"
}
```

### Toggle a Flag
- Method: `PUT`
- URL: `http://localhost:8081/flags/my_feature/toggle`

### Get All Flags
- Method: `GET`
- URL: `http://localhost:8081/flags`

### Get Single Flag
- Method: `GET`
- URL: `http://localhost:8081/flags/my_feature`

## Common Issues

### PostgreSQL Connection Error
- Ensure Docker Desktop is running
- Run `docker-compose up` first before starting backend
- Check DATABASE_URL in `.env` matches docker-compose configuration

### Port Already in Use
- Database (5432): `Get-Process | Where-Object {$_.ProcessName -like "*postgres*"} | Stop-Process -Force`
- Backend (8081): Kill process using that port
- Frontend (3000): React will usually assign another port automatically

### CORS Errors
- Backend has CORS enabled for development (all origins)
- Frontend calls `http://localhost:8081` by default

## Development

### Backend Changes
Edit `backend-node/server.js` and restart the server:
```powershell
npm start
```

### Frontend Changes
Edit files in `frontend-react/src/` and hot-reload automatically refreshes the browser.

## Stopping Services

Press `Ctrl+C` in each terminal to stop:
- Docker: Stops PostgreSQL
- Backend: Stops Express server
- Frontend: Stops React dev server

## Future Enhancements

- User authentication and authorization
- Flag targeting by user segments
- Flag scheduling
- Audit logs
- Multiple environments (dev, staging, prod)
- Statistics and analytics
- Integration with Unleash for advanced features


