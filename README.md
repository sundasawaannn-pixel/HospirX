# MediSphere - Smart Healthcare Management System

![MediSphere](https://img.shields.io/badge/MediSphere-Healthcare-blue)
![MERN Stack](https://img.shields.io/badge/Stack-MERN-green)
![AI Chatbot](https://img.shields.io/badge/AI-Chatbot-orange)

A comprehensive web-based healthcare management platform that enables multiple hospitals to manage patient data securely with permission-based access control and AI-powered chatbot assistance.

## 📋 Table of Contents

- [Overview](#overview)
- [Features](#features)
- [Technology Stack](#technology-stack)
- [Architecture](#architecture)
- [Installation](#installation)
- [Usage](#usage)
- [API Documentation](#api-documentation)
- [Security](#security)
- [Contributing](#contributing)

## 🎯 Overview

MediSphere is a unique and secure healthcare administration system that unifies multiple hospitals on a single web-based platform. It enables hospitals to quickly and systematically handle all patient data, including reports, medical records, and treatment logs with permission-based administrative access.

### Key Objectives

- Build a web-based healthcare administration system for multiple hospitals
- Implement permission-based administrative access for data control
- Include an AI-powered chatbot to answer questions and provide patient support
- Manage all patient data effectively and safely
- Ensure data confidentiality, transparency, and reliability across all hospitals

## ✨ Features

### Multi-Hospital Management
- **Unified Platform**: Single platform connecting multiple hospitals
- **Hospital Administration**: Each hospital has dedicated admin access
- **Data Isolation**: Hospital-specific data segregation for privacy

### Patient Management
- **Complete Patient Records**: Comprehensive patient demographics and history
- **Medical Records**: Secure storage of diagnoses, treatments, and prescriptions
- **Report Management**: Upload and access medical reports and test results

### Appointment System
- **Easy Scheduling**: Book appointments with doctors across hospitals
- **Appointment Management**: View, modify, and cancel appointments
- **Doctor Availability**: Check doctor schedules and availability

### AI-Powered Chatbot
- **24/7 Assistance**: Round-the-clock patient support
- **Medical Queries**: Answer common healthcare questions
- **Appointment Help**: Assist with appointment scheduling
- **NLP-Based**: Natural language processing for human-like interactions

### Role-Based Access Control
- **Super Admin**: Manage hospitals and system-wide settings
- **Hospital Admin**: Manage hospital-specific data and staff
- **Doctor**: Access and update patient medical records
- **Staff**: Limited access based on responsibilities

### Security & Privacy
- **JWT Authentication**: Secure token-based authentication
- **Data Encryption**: Encrypted password storage with bcrypt
- **Permission-Based Access**: Strict role-based access control
- **CORS Protection**: Configured cross-origin resource sharing

## 🛠️ Technology Stack

### Backend
- **Node.js**: Runtime environment
- **Express.js**: Web application framework
- **MongoDB**: NoSQL database for data storage
- **Mongoose**: MongoDB object modeling
- **JWT**: JSON Web Tokens for authentication
- **bcrypt**: Password hashing

### Frontend
- **React.js**: UI library
- **Vite**: Build tool and development server
- **Axios**: HTTP client for API requests
- **React Router**: Client-side routing

### AI Chatbot
- **Python 3.8+**: Programming language
- **Flask**: Micro web framework
- **NLTK**: Natural Language Toolkit
- **scikit-learn**: Machine learning (TF-IDF, cosine similarity)
- **Flask-CORS**: Cross-origin resource sharing

## 🏗️ Architecture

```
MediSphere/
├── backend/              # Node.js + Express backend
│   ├── controllers/      # Request handlers
│   ├── models/          # MongoDB schemas
│   ├── routes/          # API routes
│   ├── middlewares/     # Authentication & validation
│   └── server.js        # Entry point
│
├── frontend/            # React.js frontend
│   ├── src/
│   │   ├── Pages/       # Page components
│   │   ├── components/  # Reusable components
│   │   └── utils/       # Utility functions
│   └── index.html
│
└── chatbot/             # Python AI chatbot service
    ├── app.py           # Flask API server
    ├── chatbot_engine.py # NLP engine
    └── training_data.json # Intent training data
```

## 🚀 Installation

### Prerequisites

- **Node.js** (v16 or higher)
- **MongoDB** (v5 or higher)
- **Python** (v3.8 or higher)
- **npm** or **yarn**

### Step 1: Clone the Repository

```bash
git clone https://github.com/yourusername/medisphere.git
cd medisphere
```

### Step 2: Backend Setup

```bash
cd backend
npm install

# Create .env file (copy from .env.example if available)
# Add the following variables:
# MONGO_URI=mongodb://localhost:27017/medisphere
# JWT_SECRET=your_jwt_secret_key
# PORT=5000
# CHATBOT_SERVICE_URL=http://localhost:5001

npm start
```

### Step 3: Frontend Setup

```bash
cd frontend
npm install
npm run dev
```

### Step 4: Chatbot Service Setup

```bash
cd chatbot
pip install -r requirements.txt

# Copy .env.example to .env (if needed)
python app.py
```

## 💻 Usage

### Starting All Services

1. **Start MongoDB**:
   ```bash
   mongod
   ```

2. **Start Backend** (Terminal 1):
   ```bash
   cd backend
   npm start
   ```

3. **Start Frontend** (Terminal 2):
   ```bash
   cd frontend
   npm run dev
   ```

4. **Start Chatbot Service** (Terminal 3):
   ```bash
   cd chatbot
   python app.py
   ```

### Accessing the Application

- **Frontend**: http://localhost:5173
- **Backend API**: http://localhost:5000
- **Chatbot API**: http://localhost:5001

### Default User Roles

After installation, register users with different roles:
- **Super Admin**: First registered user or manually set in database
- **Hospital Admin**: Assigned by super admin
- **Doctor**: Registered with doctor role
- **Staff**: Registered with staff role

## 📚 API Documentation

### Authentication Endpoints

- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - User login
- `POST /api/auth/logout` - User logout

### Hospital Endpoints

- `GET /api/hospitals` - Get all hospitals
- `POST /api/hospitals` - Create hospital (Super Admin)
- `PUT /api/hospitals/:id` - Update hospital
- `DELETE /api/hospitals/:id` - Delete hospital

### Patient Endpoints

- `GET /api/patients` - Get patients (filtered by hospital)
- `POST /api/patients` - Add new patient
- `GET /api/patients/:id` - Get patient details
- `PUT /api/patients/:id` - Update patient
- `DELETE /api/patients/:id` - Delete patient

### Appointment Endpoints

- `GET /api/appointments` - Get appointments
- `POST /api/appointments` - Create appointment
- `PUT /api/appointments/:id` - Update appointment
- `DELETE /api/appointments/:id` - Cancel appointment

### Medical Records Endpoints

- `GET /api/medical-records/patient/:patientId` - Get patient records
- `POST /api/medical-records` - Add medical record
- `PUT /api/medical-records/:id` - Update record
- `DELETE /api/medical-records/:id` - Delete record

### Chatbot Endpoints

- `POST /api/chatbot/bot` - Send message to chatbot
- `GET /api/chatbot/bot/history` - Get chat history
- `DELETE /api/chatbot/bot/history` - Clear chat history

## 🔒 Security

### Implemented Security Measures

- **Password Encryption**: bcrypt hashing with salt rounds
- **JWT Authentication**: Secure token-based authentication
- **Role-Based Access**: Strict permission checking
- **Input Validation**: Server-side validation for all inputs
- **CORS Configuration**: Controlled cross-origin requests
- **Hospital Data Isolation**: Users can only access their hospital's data

### Production Recommendations

For production deployment, additionally implement:
- HTTPS/SSL certificates
- Database encryption at rest
- Rate limiting
- HIPAA compliance measures
- Regular security audits
- Data backup and recovery systems

## 🧪 Testing

### Backend Testing

```bash
cd backend
npm test
```

### Frontend Testing

```bash
cd frontend
npm test
```

### Manual Testing Checklist

- [ ] User registration and login
- [ ] Hospital creation (Super Admin)
- [ ] Patient management (CRUD operations)
- [ ] Appointment scheduling
- [ ] Medical records management
- [ ] Chatbot interactions
- [ ] Role-based access control
- [ ] Data isolation between hospitals

## 📝 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 👥 Contributors

- Ahmed ur Rehman - Initial Development

## 🙏 Acknowledgments

- MERN Stack Community
- NLTK and scikit-learn teams
- Healthcare professionals for domain knowledge

## 📞 Support

For support, email ahmed.rehman4541@gmail.com or create an issue in the repository.

---

**MediSphere** - Transforming Healthcare Management 🏥
