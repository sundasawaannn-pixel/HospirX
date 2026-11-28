# Quick Fix Guide

## Issue 1: Can't Access Admin Dashboard

Your user has `role: "adminz"` which is invalid. It should be one of:
- `patient`
- `doctor`
- `hospital_admin`
- `superadmin`

### Fix Using MongoDB Compass:
1. Open MongoDB Compass
2. Connect to `mongodb://localhost:27017`
3. Go to `medisphere` database → `users` collection
4. Find your user (email: `rehman.ahmed4541@gmail.com`)
5. Click the edit icon
6. Change the `role` field from `"adminz"` to `"superadmin"`
7. Save
8. Logout and login again

### Fix Using Script:
```bash
cd backend
node fix_user_role.js rehman.ahmed4541@gmail.com superadmin
```

---

## Issue 2: No Way Back to Dashboard from Site

**FIXED!** The navbar now shows:
- **Doctor Dashboard** link for doctors
- **Admin Dashboard** link for admins
- **Logout** button for all logged-in users

After fixing your role and logging in again, you'll see the dashboard link in the navbar!

---

## Testing After Fix:

1. **Fix your role** (use one of the methods above)
2. **Logout** from the site
3. **Login again** with your credentials
4. You should now see:
   - "Admin Dashboard" link in navbar (purple icon)
   - Redirect to `/admin/dashboard` after login
5. Click "Back to Site" to go home
6. Click "Admin Dashboard" in navbar to return!

---

## Available Scripts:

### Fix User Role
```bash
node fix_user_role.js <email> <role>
```

### Promote to Admin (Superadmin only)
```bash
node promote_to_admin.js <email>
```

### Add Sample Hospitals
```bash
node add_sample_hospitals.js
```

---

## Valid Roles:

- **patient** - Regular users (default)
- **doctor** - Medical professionals → Doctor Dashboard
- **hospital_admin** - Hospital administrators → Admin Dashboard
- **superadmin** - System administrators → Admin Dashboard

---

## Dashboard URLs:

- Patient: `http://localhost:5173/` (Home)
- Doctor: `http://localhost:5173/doctor/dashboard`
- Admin: `http://localhost:5173/admin/dashboard`
