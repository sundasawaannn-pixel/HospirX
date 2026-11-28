# Troubleshooting Admin Dashboard Issues

## Issue: Getting 500 Errors When Navigating to Admin Pages

### Quick Fixes:

## 1. **Restart Backend Server**

The backend must be running for the admin dashboard to work.

```bash
# Stop any running backend (Ctrl+C)
cd backend
npm run dev
```

You should see:
```
✅ MongoDB Connected
Server running on port 5000
```

---

## 2. **Check MongoDB is Running**

Make sure MongoDB is running on your system:

```bash
# Windows
mongod

# Or check if it's running as a service
```

---

## 3. **Clear Browser Cache and Logout/Login**

Sometimes old tokens cause issues:

1. Open browser DevTools (F12)
2. Go to Application → Local Storage
3. Clear all `localhost:5173` data
4. Refresh page
5. Login again

---

## 4. **Verify Your Role in Database**

Open MongoDB Compass and check:
- Database: `medisphere`
- Collection: `users`
- Find your user
- Check `role` field = `"superadmin"`

If not, run:
```bash
cd backend
node fix_user_role.js your@email.com superadmin
```

---

## 5. **Test Backend Endpoints**

Open browser and test these URLs:

### Test 1: Backend Health
```
http://localhost:5000/
```
Should show: `{"status":"success","message":"MediSphere Backend API is running successfully..."}`

### Test 2: Login
```
POST http://localhost:5000/api/auth/login
```

### Test 3: Get Hospitals (needs auth)
```
GET http://localhost:5000/api/hospitals
```

---

## 6. **Check Console for Errors**

Open browser DevTools (F12) → Console tab

Look for errors like:
- ❌ `Failed to fetch`
- ❌ `Network Error`
- ❌ `401 Unauthorized`
- ❌ `500 Internal Server Error`

---

## 7. **Verify Frontend is Running**

```bash
cd frontend
npm run dev
```

Should run on: `http://localhost:5173`

---

## Common Error Solutions:

### Error: "Failed to load dashboard data"
**Solution**: Backend is not running. Start it with `npm run dev`

### Error: "401 Unauthorized"
**Solution**: Token expired. Logout and login again.

### Error: "500 Internal Server Error"
**Solution**: Check backend console for error details. Usually MongoDB connection issue.

### Error: "Network Error"
**Solution**: 
1. Backend not running
2. Wrong API_BASE_URL in frontend config
3. CORS issue

---

## Step-by-Step Testing:

### Step 1: Start Backend
```bash
cd backend
npm run dev
```

### Step 2: Start Frontend
```bash
cd frontend  
npm run dev
```

### Step 3: Fix Your Role
```bash
cd backend
node fix_user_role.js rehman.ahmed4541@gmail.com superadmin
```

### Step 4: Clear Browser Data
- F12 → Application → Clear Storage → Clear site data

### Step 5: Login Fresh
- Go to `http://localhost:5173/login`
- Login with your credentials
- Should redirect to `/admin/dashboard`

### Step 6: Test Navigation
- Click "Manage Hospitals"
- Click "Manage Users"
- Should work without errors!

---

## Still Not Working?

### Check Backend Console Output

When you click "Manage Hospitals", check the backend terminal for errors like:

```
GET /api/hospitals 500 50ms
Error: ...
```

This will tell you exactly what's wrong.

### Check Network Tab

1. F12 → Network tab
2. Click "Manage Hospitals"
3. Look for red/failed requests
4. Click on failed request
5. Check "Response" tab for error message

---

## Most Common Issue:

**Backend not running!**

Make sure you see this in backend terminal:
```
✅ MongoDB Connected
Server running on port 5000
```

If you don't see this, the backend isn't running and admin dashboard won't work!
