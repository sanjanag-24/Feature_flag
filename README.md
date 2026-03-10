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
- **Frontend**: Reactnode 
- **Database**: PostgreSQL
- **API**: RESTful API

## Prerequisites

- Node.js 18+ and npm 10+
- Docker & Docker Desktop
- PostgreSQL (via Docker) or local PostgreSQL 12+

## Architecture Overview

User → React UI → Express API → PostgreSQL Database

## Assumptions

1. **Local Development Environment**: The setup assumes running on a local machine with Docker support
2. **PostgreSQL Database**: Assumes PostgreSQL is available via Docker Compose
3. **Node.js Version Compatibility**: Projects assume Node.js 18+ and npm 10+
4. **CORS for Development**: Backend CORS is enabled for all origins
5. **Single User/No Authentication**: Current implementation does not include user authentication or authorization
6. **Real-time UI Updates**: Frontend fetches data on demand rather than using WebSockets for real-time updates
7. **Synchronous Operations**: All API calls are synchronous with no queuing or async job processing
8. **In-Memory Flag State**: Flag state persists only in the database; no in-memory caching in backend
9. **Simple Naming Convention**: Flag names are unique and case-sensitive identifiers

**Component Details:**
- **Frontend**: React SPA that provides a user interface for creating and toggling flags
- **Backend API**: Express.js server handling all business logic and database operations
- **Database**: PostgreSQL for persistent storage of flag configurations


Follow these three steps in separate terminal windows:

**Step 1: Start the Database**
```powershell
docker-compose up
```
Wait for PostgreSQL to be ready (you'll see "database system is ready to accept connections").

**Step 2: Start the Backend Server** (new terminal)
```powershell
cd backend-node
npm install
npm start
```
Backend will be available at `http://localhost:8081`

**Step 3: Start the Frontend** (new terminal)
```powershell
cd frontend-react
npm install
npm start
```
Frontend will open automatically at `http://localhost:3000`

### Detailed Setup Instructions

#### 1. Start PostgreSQL Database

PostgreSQL runs in Docker. Make sure Docker Desktop is running first, then:

```powershell
docker-compose up
```

The database will start on `localhost:5432`. This creates the `flag` database automatically.

#### 2. Backend Setup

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

#### 3. Frontend Setup

Navigate to the frontend directory and run:

```powershell
cd frontend-react

# Install dependencies
npm install

# Start the development server
npm start
```

The frontend will open at `http://localhost:3000`


