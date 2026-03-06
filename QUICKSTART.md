# Quick Start Guide

Get the Feature Flag Management Platform up and running in minutes!

## Prerequisites

- Docker & Docker Desktop
- Node.js 18+
- npm 10+

## Step-by-Step Setup

### Step 1: Start PostgreSQL (Docker)

Make sure Docker Desktop is running, then:

```powershell
docker-compose up
```

Wait for the message: `database system is ready to accept connections`

This starts PostgreSQL on `localhost:5432` with database `flag` ready to use.

### Step 2: Start Backend (New Terminal)

```powershell
cd backend-node

# Install dependencies
npm install

# Start the server
npm start
```

Backend runs on `http://localhost:8081`

You should see: `server running on port 8081`

### Step 3: Start Frontend (New Terminal)

```powershell
cd frontend-react

# Install dependencies
npm install

# Start development server
npm start
```

Frontend automatically opens at `http://localhost:3000`

---

## First Steps After Setup

1. **Access the UI**: http://localhost:3000
2. **Create a flag**: 
   - Type a flag name (e.g., "new_dashboard")
   - Click **Create**
3. **Toggle the flag**: 
   - Click the toggle switch to enable/disable it
   - The UI updates in real-time
4. **Check status**: 
   - Enabled flags show green toggle
   - Disabled flags show gray toggle

---

## Testing the API with Postman

### Create a Flag
```
POST http://localhost:8081/flags
Content-Type: application/json

{
  "name": "my_feature"
}
```

### List All Flags
```
GET http://localhost:8081/flags
```

### Get Flag Status
```
GET http://localhost:8081/flags/my_feature
```

### Toggle a Flag
```
PUT http://localhost:8081/flags/my_feature/toggle
```

---

## Testing with PowerShell/curl

```powershell
# Create a flag
Invoke-WebRequest -Uri "http://localhost:8081/flags" -Method POST `
  -Headers @{"Content-Type"="application/json"} `
  -Body '{"name":"test_flag"}'

# Get all flags
Invoke-WebRequest -Uri "http://localhost:8081/flags" -Method GET

# Toggle a flag
Invoke-WebRequest -Uri "http://localhost:8081/flags/test_flag/toggle" -Method PUT
```

---

## Stopping Services

Press `Ctrl+C` in each terminal:

```powershell
# Terminal 1: Stop Docker/PostgreSQL
Ctrl+C

# Terminal 2: Stop Backend
Ctrl+C

# Terminal 3: Stop Frontend
Ctrl+C
```

---

## Troubleshooting

### PostgreSQL won't start
- Ensure Docker Desktop is running
- If port 5432 is in use: `Get-Process | Where-Object {$_.ProcessName -like "*postgres*"} | Stop-Process -Force`

### Backend shows connection error
- Ensure Docker/PostgreSQL is running first
- Restart backend: `npm start`

### Frontend can't reach backend
- Ensure backend is running on port 8081
- Check browser console (F12) for network errors

### Port already in use
- **8081 (backend)**: Kill the process or change PORT in backend-node/.env
- **3000 (frontend)**: React will usually assign another port automatically
- **5432 (database)**: Kill PostgreSQL process or use different port

---

## Project Structure

```
feature-flags/
├── backend-node/              # Node.js Express API
│   ├── server.js             # Backend server
│   ├── package.json          # Dependencies
│   └── .env.example          # Environment template
├── frontend-react/           # React UI
│   ├── src/
│   │   ├── App.js
│   │   ├── components/
│   │   │   └── FlagManager.js
│   │   └── services/
│   │       └── flag.js
│   └── package.json
├── docker-compose.yml        # PostgreSQL only
└── README.md                 # Full documentation
```

---

## Next Steps

- Check [README.md](README.md) for detailed documentation
- Use Postman to test all API endpoints
- Modify flags in the UI and watch them update instantly
- Add flag checking logic to your own applications

---

**Happy flag managing! 🚀**
