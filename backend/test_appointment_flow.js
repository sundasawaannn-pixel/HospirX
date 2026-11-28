import axios from 'axios';
import fs from 'fs';

const API_URL = 'http://localhost:5000/api';
const logFile = 'test_flow_output_utf8.txt';

// Clear previous log
if (fs.existsSync(logFile)) fs.unlinkSync(logFile);

function log(msg) {
    if (typeof msg === 'object') msg = JSON.stringify(msg, null, 2);
    console.log(msg);
    fs.appendFileSync(logFile, msg + '\n', 'utf8');
}

function errorLog(msg) {
    if (typeof msg === 'object') msg = JSON.stringify(msg, null, 2);
    console.error(msg);
    fs.appendFileSync(logFile, "ERROR: " + msg + '\n', 'utf8');
}

async function runTest() {
    try {
        log('--- STARTING APPOINTMENT FLOW TEST ---');

        // 1. Setup Data
        const uniqueSuffix = Date.now();
        const hospitalName = `Test Hospital ${uniqueSuffix}`;
        const doctorEmail = `doctor_${uniqueSuffix}@example.com`;
        const patientEmail = `patient_${uniqueSuffix}@example.com`;
        const password = 'password123';

        // --- A. Create Hospital (via Admin) ---
        const adminEmail = `admin_${uniqueSuffix}@example.com`;
        
        try {
            await axios.post(`${API_URL}/auth/register`, {
                name: 'Test Admin',
                email: adminEmail,
                password: password,
                role: 'superadmin'
            });
        } catch (e) {
             // Ignore if exists
        }
        
        const adminLogin = await axios.post(`${API_URL}/auth/login`, { email: adminEmail, password });
        const adminToken = adminLogin.data.token;
        log('1. Admin Registered & Logged In');

        // Create Hospital
        const hospitalRes = await axios.post(`${API_URL}/hospitals`, {
            name: hospitalName,
            city: 'Test City',
            address: '123 Test St',
            phone: '555-1234',
            email: `hospital_${uniqueSuffix}@test.com`,
            website: 'http://test.com',
            description: 'Test Description',
            specialities: ['General']
        }, { headers: { Authorization: `Bearer ${adminToken}` }});
        
        const hospitalId = hospitalRes.data.hospital._id;
        log(`2. Hospital Created: ${hospitalName} (${hospitalId})`);

        // --- B. Register Doctor & Assign to Hospital ---
        const doctorRegReponse = await axios.post(`${API_URL}/auth/register`, {
            name: 'Dr. Test',
            email: doctorEmail,
            password: password,
            role: 'doctor',
            specialization: 'Cardiology',
            hospital: hospitalId 
        });
        
        const doctorUser = doctorRegReponse.data.user;
        const doctorLogin = await axios.post(`${API_URL}/auth/login`, { email: doctorEmail, password });
        const doctorToken = doctorLogin.data.token;
        
         // Check if hospital link persisted
        if (!doctorRegReponse.data.user.hospital) {
             await axios.put(`${API_URL}/users/${doctorUser.id}/roles`, {
                 roles: ['doctor'],
                 hospital: hospitalId
             }, { headers: { Authorization: `Bearer ${adminToken}` }});
             log('3. Doctor Linked to Hospital via Update');
        } else {
             log('3. Doctor Registered with Hospital');
        }

        // --- C. Fetch Doctors for Hospital (Verify Endpoint Fix) ---
        const fetchDoctorsRes = await axios.get(`${API_URL}/users/doctors/hospital/${hospitalId}`);
        const doctorsList = fetchDoctorsRes.data.doctors;
        const doctorFound = doctorsList.find(d => d.email === doctorEmail || d._id === doctorUser.id);
        
        if (!doctorFound) {
            throw new Error('Doctor not found in hospital list! Endpoint might still be broken or data not synced.');
        }
        log('4. VERIFIED: Doctor correctly fetched from /users/doctors/hospital/:id');

        // --- D. Register Patient ---
        await axios.post(`${API_URL}/auth/register`, {
            name: 'Test Patient',
            email: patientEmail,
            password: password,
            role: 'patient'
        });
        const patientLogin = await axios.post(`${API_URL}/auth/login`, { email: patientEmail, password });
        const patientToken = patientLogin.data.token;
        log('5. Patient Registered & Logged In');

        // --- E. Book Appointment ---
        const appointmentData = {
            patientName: 'Test Patient',
            email: patientEmail, // This will be lowercased by backend logic
            phone: '555-9999',
            hospital: hospitalId,
            doctor: doctorFound._id,
            appointmentDate: new Date(Date.now() + 86400000).toISOString(), 
            reason: 'Checkup',
            status: 'pending'
        };

        const bookRes = await axios.post(`${API_URL}/appointments`, appointmentData, {
            headers: { Authorization: `Bearer ${patientToken}` }
        });
        
        const appointment = bookRes.data.appointment;
        const appointmentId = appointment._id;
        log(`6. Appointment Booked: ${appointmentId}`);

        // --- NEW: VERIFY PATIENT LINKAGE ---
        if (appointment.patient !== patientLogin.data.user.id) {
            throw new Error(`Appointment NOT linked to logged-in user! Expected ${patientLogin.data.user.id}, got ${appointment.patient}`);
        }
        log('6b. VERIFIED: Appointment includes correct patient ID linkage');

        // --- F. Doctor Sees Appointment ---
        const doctorApptsRes = await axios.get(`${API_URL}/appointments/user/${doctorUser.id}`, {
            headers: { Authorization: `Bearer ${doctorToken}` }
        });
        const doctorAppts = doctorApptsRes.data.appointments || [];
        const foundAppt = doctorAppts.find(a => a._id === appointmentId);
        
        if (!foundAppt) throw new Error('Appointment not visible in Doctor Dashboard');
        log('7. Doctor sees pending appointment');

        // --- G. Doctor Confirms Appointment ---
        await axios.put(`${API_URL}/appointments/${appointmentId}/status`, { status: 'confirmed' }, {
            headers: { Authorization: `Bearer ${doctorToken}` }
        });
        log('8. Doctor Confirmed Appointment');

        // --- H. Doctor Completes Appointment ---
        await axios.put(`${API_URL}/appointments/${appointmentId}/status`, { status: 'completed' }, {
            headers: { Authorization: `Bearer ${doctorToken}` }
        });
        log('9. Doctor Completed Appointment');

        // --- I. Verify Patient Sees Completion ---
        const patientApptsRes = await axios.get(`${API_URL}/appointments/user/${patientLogin.data.user.id}`, {
            headers: { Authorization: `Bearer ${patientToken}` }
        });
        const finalAppt = patientApptsRes.data.appointments.find(a => a._id === appointmentId);
        
        if (!finalAppt) {
             throw new Error("Patient cannot see the appointment after creation!");
        }
        if (finalAppt.status !== 'completed') {
            throw new Error(`Appointment status mismatch. Expected 'completed', got '${finalAppt.status}'`);
        }
        log('10. Patient verification successful: Status is completed');

        log('--- TEST COMPLETED SUCCESSFULLY ---');
        
    } catch (error) {
        errorLog('--- TEST FAILED ---');
        if (error.response) {
            errorLog(`API Error: ${error.response.status} - ${JSON.stringify(error.response.data)}`);
        } else {
            errorLog(`Error: ${error.message}`);
        }
        process.exit(1);
    }
}

runTest();
