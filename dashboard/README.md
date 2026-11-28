# MediSphere Admin Dashboard

A comprehensive admin dashboard for managing the MediSphere healthcare platform.

## Features

### 🏥 Hospital Management
- View all registered hospitals
- Add new hospitals
- Edit hospital details
- Delete hospitals
- Search and filter functionality

### 📅 Appointment Management
- View all appointments
- Filter by status (Pending, Confirmed, Completed, Cancelled)
- Update appointment status
- View detailed appointment information
- Search by patient name or email

### 👥 User Management
- View all users
- Filter by role (Patient, Doctor, Hospital Admin, Super Admin)
- Edit user roles
- Delete users
- Search functionality

### 📊 Dashboard Overview
- Statistics cards showing total counts
- Quick stats for today's appointments
- Recent appointments list
- Trend indicators

## Getting Started

### Prerequisites
- Node.js (v14 or higher)
- MongoDB running
- Backend API running on port 5000

### Installation

1. Install dependencies:
```bash
cd dashboard
npm install
```

2. Create `.env` file:
```env
VITE_API_URL=http://localhost:5000
```

3. Start the development server:
```bash
npm run dev
```

The dashboard will be available at `http://localhost:5174`

## Promoting a User to Admin

Since there's no admin registration, you need to promote an existing user via the database:

1. First, create a regular user account through the main frontend
2. Run the promotion script from the backend directory:

```bash
cd ../backend
node promote_to_admin.js <user-email>
```

Example:
```bash
node promote_to_admin.js ahmed.rehman451q@gmail.com
```

This will add the `superadmin` role to the user, allowing them to access the admin dashboard.

## Login

1. Navigate to `http://localhost:5174/login`
2. Enter your promoted admin credentials
3. Access the full admin dashboard

## Dashboard Routes

- `/` - Dashboard Overview
- `/hospitals` - Hospital Management
- `/appointments` - Appointment Management
- `/users` - User Management
- `/doctors` - Doctors List
- `/add-doctor` - Add New Doctor
- `/add-admin` - Add New Admin
- `/messages` - Messages

## Tech Stack

- **Frontend**: React 18, Vite
- **Routing**: React Router DOM v6
- **HTTP Client**: Axios
- **Notifications**: React Toastify
- **Icons**: React Icons
- **Styling**: CSS3 with modern features

## Design Features

- 🎨 Modern dark sidebar with gradient accents
- 💜 Purple gradient theme throughout
- 🌊 Smooth animations and transitions
- 📱 Fully responsive design
- 🔒 Protected routes with authentication
- 🎯 Intuitive navigation
- ✨ Glassmorphism effects

## API Endpoints Used

### Hospitals
- `GET /api/hospitals` - Get all hospitals
- `POST /api/hospitals` - Create hospital
- `PUT /api/hospitals/:id` - Update hospital
- `DELETE /api/hospitals/:id` - Delete hospital

### Appointments
- `GET /api/appointments` - Get all appointments
- `PUT /api/appointments/:id` - Update appointment status

### Users
- `GET /api/users` - Get all users
- `PUT /api/users/:id/roles` - Update user roles
- `DELETE /api/users/:id` - Delete user

### Authentication
- `POST /api/auth/login` - Admin login

## Security

- JWT token-based authentication
- Protected routes
- Role-based access control
- Automatic token refresh
- Secure logout

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Edge (latest)
- Safari (latest)

## License

MIT

## Support

For issues or questions, please contact the development team.
