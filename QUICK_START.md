# MediSphere Quick Start Guide

## 🚀 Starting All Services

### Option 1: Manual Start (Recommended for First Time)

Open **4 separate terminal windows** and run these commands:

#### Terminal 1 - MongoDB
```bash
mongod
# OR if MongoDB is installed as a service:
net start MongoDB
```

#### Terminal 2 - Chatbot Service ⚠️ START THIS FIRST!
```bash
cd d:\MediSphere\chatbot
python app.py
```
**Wait for**: `MediSphere Chatbot API Server` message

#### Terminal 3 - Backend
```bash
cd d:\MediSphere\backend
npm start
```
**Wait for**: `Server running on port 5000` and `MongoDB Connected`

#### Terminal 4 - Frontend
```bash
cd d:\MediSphere\frontend
npm run dev
```
**Wait for**: `Local: http://localhost:5173`

---

### Option 2: Quick Start with Batch File

**For Chatbot Service:**
```bash
cd d:\MediSphere\chatbot
start_chatbot.bat
```

---

## ✅ Verify Services are Running

Check these URLs in your browser:

1. **Frontend**: http://localhost:5173 (should show MediSphere homepage)
2. **Backend**: http://localhost:5000 (should show API status)
3. **Chatbot**: http://localhost:5001 (should show chatbot API status)

---

## 🐛 Troubleshooting

### "Chatbot service is currently unavailable"
**Cause**: Python chatbot service (port 5001) is not running

**Fix**:
1. Open a new terminal
2. `cd d:\MediSphere\chatbot`
3. `python app.py`
4. Wait for "MediSphere Chatbot API Server" message
5. Refresh your browser

### "MongoDB connection failed"
**Fix**:
```bash
# Start MongoDB service
net start MongoDB
# OR run manually
mongod
```

### Python Dependencies Missing
```bash
cd d:\MediSphere\chatbot
pip install -r requirements.txt
```

---

## 🎯 Testing the Chatbot

Once all services are running:

1. Open http://localhost:5173
2. Click the chatbot button (💬) in bottom-right
3. Type: "Hello"
4. You should get a greeting response!

If you still see "service unavailable", check Terminal 2 to ensure the Python chatbot is running.
