# MediSphere Backend Setup Guide

## Quick Start

### 1. Install Dependencies
```bash
cd backend
npm install
```

### 2. Configure Environment
Create `.env` file with:
```env
MONGO_URI=mongodb://localhost:27017/medisphere
JWT_SECRET=your_secret_key_here
PORT=5000
```

### 3. Start MongoDB
Make sure MongoDB is running on your system.

### 4. Start Backend Server
```bash
npm run dev
```

Server will run on `http://localhost:5000`

### 5. Add Sample Hospitals (Optional)
```bash
node add_sample_hospitals.js
```

### 6. Promote User to Admin
After creating a user account through the frontend:
```bash
node promote_to_admin.js user@example.com
```

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user

### Users (Admin)
- `GET /api/users` - Get all users
- `GET /api/users/:id` - Get user by ID
- `PUT /api/users/:id` - Update user
- `PUT /api/users/:id/roles` - Update user roles (superadmin only)
- `DELETE /api/users/:id` - Delete user

### Hospitals
- `GET /api/hospitals` - Get all hospitals (public)
- `GET /api/hospitals/:id` - Get hospital by ID
- `POST /api/hospitals` - Create hospital (superadmin)
- `PUT /api/hospitals/:id` - Update hospital (admin)
- `DELETE /api/hospitals/:id` - Delete hospital (superadmin)

### Appointments
- `GET /api/appointments` - Get all appointments (admin)
- `GET /api/appointments/:id` - Get appointment by ID
- `GET /api/appointments/user/:userId` - Get user's appointments
- `POST /api/appointments` - Create appointment
- `PUT /api/appointments/:id` - Update appointment (admin)
- `PUT /api/appointments/:id/status` - Update appointment status (admin)
- `DELETE /api/appointments/:id` - Delete appointment (admin)

## Database Models

### User
- name, email, password
- roles: ['patient', 'doctor', 'hospital_admin', 'superadmin']
- hospital (reference)
- isActive

### Hospital
- name, address, city
- phone, email
- adminUsers (references)
- isActive

### Appointment
- patient, doctor, hospital (references)
- appointmentDate
- status: ['pending', 'confirmed', 'completed', 'cancelled']
- reason
- patientName, email, phone

## Testing

Backend is now ready to work with the integrated admin dashboard!

All endpoints are protected with JWT authentication and role-based access control.
