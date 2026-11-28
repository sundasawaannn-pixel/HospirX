# MediSphere - Complete Testing Guide

## 🚀 Quick Start

### 1. Start MongoDB
```bash
# Make sure MongoDB is running
mongod
```

### 2. Start Backend
```bash
cd backend
npm install
npm run dev
```
Backend runs on: `http://localhost:5000`

### 3. Start Frontend
```bash
cd frontend
npm install
npm run dev
```
Frontend runs on: `http://localhost:5173`

---

## 👥 Role-Based System

### User Roles
MediSphere has 4 distinct roles:

1. **Patient** - Default role for all new users
2. **Doctor** - Medical professionals
3. **Hospital Admin** - Hospital administrators
4. **Super Admin** - System administrators

### Role Field in Database
Each user now has a **primary `role` field** that you can easily change in MongoDB Compass:
- Open MongoDB Compass
- Connect to `mongodb://localhost:27017`
- Navigate to `medisphere` database → `users` collection
- Edit any user's `role` field to: `patient`, `doctor`, `hospital_admin`, or `superadmin`

---

## 🧪 Testing Workflow

### Step 1: Create Test Users

#### Create Patient Account
1. Go to `http://localhost:5173/signup`
2. Fill in details:
   - Name: `John Patient`
   - Email: `patient@test.com`
   - Password: `password123`
   - Role: Patient (default)
3. Click "Create Account"

#### Create Doctor Account
1. Go to `http://localhost:5173/signup`
2. Fill in details:
   - Name: `Dr. Sarah Smith`
   - Email: `doctor@test.com`
   - Password: `password123`
3. After signup, **change role in MongoDB Compass**:
   - Find user with email `doctor@test.com`
   - Change `role` field to `"doctor"`
   - Optionally add `specialization`: `"Cardiologist"`

#### Create Admin Account
1. Go to `http://localhost:5173/signup`
2. Fill in details:
   - Name: `Admin User`
   - Email: `admin@test.com`
   - Password: `password123`
3. **Promote to admin via script**:
```bash
cd backend
node promote_to_admin.js admin@test.com
```

---

### Step 2: Test Patient Flow

1. **Login as Patient**
   - Email: `patient@test.com`
   - Password: `password123`
   - Should redirect to **Home Page**

2. **Book Appointment**
   - Navigate to Home page
   - Scroll to "Book Appointment" section
   - Fill in appointment details
   - Submit

3. **View Appointments**
   - Check if appointment was created

---

### Step 3: Test Doctor Flow

1. **Login as Doctor**
   - Email: `doctor@test.com`
   - Password: `password123`
   - Should redirect to **Doctor Dashboard** (`/doctor/dashboard`)

2. **Doctor Dashboard Features**
   - View appointment statistics
   - See list of appointments
   - **Confirm** pending appointments
   - **Cancel** appointments
   - **Mark as Complete** confirmed appointments

3. **Test Actions**
   - Find a pending appointment
   - Click "Confirm" button
   - Status should change to "Confirmed"
   - Click "Mark Complete"
   - Status should change to "Completed"

---

### Step 4: Test Admin Flow

1. **Login as Admin**
   - Email: `admin@test.com`
   - Password: `password123`
   - Should redirect to **Admin Dashboard** (`/admin/dashboard`)

2. **Admin Dashboard Features**
   - View all statistics
   - See recent appointments
   - Navigate to different sections

3. **Manage Hospitals**
   - Click "Hospitals" in sidebar (if available)
   - Add new hospital
   - Edit hospital details
   - Delete hospital

4. **Manage Users**
   - View all users
   - Change user roles
   - Delete users

5. **Manage Appointments**
   - View all appointments
   - Filter by status
   - Update appointment status

---

## 📊 Database Structure

### Users Collection
```javascript
{
  _id: ObjectId,
  name: String,
  email: String (unique),
  password: String (hashed),
  role: String, // PRIMARY ROLE: "patient", "doctor", "hospital_admin", "superadmin"
  roles: [String], // Array of roles (for multi-role support)
  hospital: ObjectId (ref: Hospital),
  specialization: String, // For doctors
  licenseNumber: String, // For doctors
  experience: Number, // For doctors
  phone: String,
  avatarUrl: String,
  isActive: Boolean,
  createdAt: Date,
  updatedAt: Date
}
```

### Hospitals Collection
```javascript
{
  _id: ObjectId,
  name: String,
  address: String,
  city: String,
  phone: String,
  email: String,
  adminUsers: [ObjectId], // refs to User
  isActive: Boolean,
  createdAt: Date,
  updatedAt: Date
}
```

### Appointments Collection
```javascript
{
  _id: ObjectId,
  patient: ObjectId (ref: User),
  doctor: ObjectId (ref: User),
  hospital: ObjectId (ref: Hospital),
  appointmentDate: Date,
  status: String, // "pending", "confirmed", "completed", "cancelled"
  reason: String,
  patientName: String,
  email: String,
  phone: String,
  createdAt: Date,
  updatedAt: Date
}
```

---

## 🔧 Changing User Roles

### Method 1: MongoDB Compass (Easiest)
1. Open MongoDB Compass
2. Connect to `mongodb://localhost:27017`
3. Navigate to `medisphere` → `users`
4. Find the user
5. Click edit icon
6. Change `role` field to desired role
7. Save

### Method 2: Promote Script (For Admin Only)
```bash
cd backend
node promote_to_admin.js user@example.com
```

### Method 3: Admin Dashboard (Future Feature)
- Login as superadmin
- Go to Users section
- Edit user roles

---

## 🎯 Testing Checklist

### Patient Tests
- [ ] Sign up as patient
- [ ] Login as patient
- [ ] View home page
- [ ] Book appointment
- [ ] View hospitals
- [ ] Contact form

### Doctor Tests
- [ ] Change user role to doctor in DB
- [ ] Login as doctor
- [ ] See doctor dashboard
- [ ] View appointments list
- [ ] Confirm appointment
- [ ] Cancel appointment
- [ ] Mark appointment complete
- [ ] Logout

### Admin Tests
- [ ] Promote user to superadmin
- [ ] Login as admin
- [ ] See admin dashboard
- [ ] View statistics
- [ ] View all users
- [ ] View all appointments
- [ ] View all hospitals
- [ ] Add hospital
- [ ] Edit hospital
- [ ] Delete hospital
- [ ] Logout

---

## 🐛 Troubleshooting

### Issue: Can't login
- Check if backend is running
- Check MongoDB connection
- Verify user exists in database

### Issue: Wrong dashboard after login
- Check user's `role` field in database
- Clear browser localStorage
- Re-login

### Issue: Appointments not showing
- Check if appointments exist in database
- Verify user ID matches
- Check API endpoint responses

### Issue: Can't change role
- Use MongoDB Compass to manually change
- Restart backend after DB changes
- Clear browser cache

---

## 📝 Sample Test Data

### Create Sample Hospitals
```bash
cd backend
node add_sample_hospitals.js
```

This adds 20 hospitals across different cities.

---

## 🎨 Dashboard URLs

- **Patient**: `http://localhost:5173/` (Home)
- **Doctor**: `http://localhost:5173/doctor/dashboard`
- **Admin**: `http://localhost:5173/admin/dashboard`

---

## ✅ Expected Behavior

### After Login:
- **Patient** → Home Page
- **Doctor** → Doctor Dashboard (Green theme)
- **Hospital Admin** → Admin Dashboard (Purple theme)
- **Super Admin** → Admin Dashboard (Purple theme)

### Dashboard Colors:
- **Doctor Dashboard**: Green gradient (`#0f766e` → `#134e4a`)
- **Admin Dashboard**: Purple gradient (`#1e3c72` → `#7e22ce`)

---

## 🚀 Ready to Test!

1. Start MongoDB
2. Start Backend (`npm run dev`)
3. Start Frontend (`npm run dev`)
4. Create test users
5. Change roles in MongoDB Compass
6. Test each role's dashboard
7. Test all features

**Everything is ready for comprehensive testing!** 🎉
