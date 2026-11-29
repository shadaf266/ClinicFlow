# MERN Stack Major Project Assignment
## Project: ClinicFlow – Smart Clinic Management & Patient Retention System

**Project Type:** Full Stack Web Application (MERN Stack)  
**Difficulty Level:** Intermediate to Advanced  
**Project Category:** Healthcare SaaS  
**Target Users:** Doctors, Dental Clinics, Receptionists and Clinic Administrators  
**Development Approach:** Individual or Team Project (as assigned by instructor)

---

# 1. Project Overview

You are required to develop a web-based healthcare SaaS application named **ClinicFlow**.

ClinicFlow is a smart clinic management platform designed to help doctors manage their patients, appointments, prescriptions, follow-ups and clinic operations from a single dashboard.

Many small clinics still manage their daily activities using registers, spreadsheets, phone calls and manual appointment systems.

Your task is to solve these real-world problems by developing a digital solution.

Imagine a dentist who sees 20–30 patients every day. Some patients require multiple visits, some miss appointments, and some forget their scheduled follow-ups.

ClinicFlow should help doctors and clinic staff manage these activities efficiently.

**Your objective is not just to create a website. Your objective is to develop a real-world software product that a doctor could potentially use in their clinic.**

# 2. Business Problem

A typical clinic faces the following challenges:

1. Patient information is maintained manually.
2. Appointment scheduling becomes difficult during busy hours.
3. Doctors cannot easily track previous patient visits.
4. Patients sometimes forget their follow-up appointments.
5. Receptionists have difficulty managing daily appointments.
6. Prescription records are difficult to maintain.
7. Doctors cannot easily track their clinic's monthly performance.

Your application must provide solutions to these problems.

# 3. User Roles

The application must support three different user roles.

### A. Doctor

The doctor should be able to:

- View the clinic dashboard.
- View all registered patients.
- View patient medical and visit history.
- Manage appointments.
- Create digital prescriptions.
- Schedule patient follow-ups.
- View clinic reports and analytics.

### B. Receptionist

The receptionist should be able to:

- Register new patients.
- Search existing patients.
- Book appointments.
- Update appointment status.
- Manage patient check-ins.
- View the daily appointment list.
- Record consultation payments.

### C. Administrator

The administrator should be able to:

- Manage clinic staff.
- Manage doctor accounts.
- View clinic information.
- Manage user roles and permissions.
- Monitor overall clinic activity.

# 4. Functional Requirements / Application Modules

## Module 1: Authentication and Authorization

Develop a secure authentication system.

Features:

- User registration and login.
- Logout functionality.
- Password hashing.
- JWT-based authentication.
- Role-based authorization.
- Protected routes.
- Forgot password functionality (optional).

Each user must have access only to the modules permitted by their role.

## Module 2: Doctor Dashboard

Create a professional dashboard for doctors.

Display:

- Total registered patients.
- Today's appointments.
- Completed consultations.
- Pending appointments.
- Upcoming follow-ups.
- Monthly consultation revenue.

Dashboard data must come dynamically from the backend.

Do not use hardcoded statistics.

## Module 3: Patient Management

Develop a complete patient management system.

Features:

- Add new patients.
- View all patients.
- Search patients by name or phone number.
- Update patient information.
- View individual patient profiles.
- View previous appointments.
- View consultation history.

Patient information may include:

- Patient name.
- Age or date of birth.
- Gender.
- Phone number.
- Email address.
- Address.
- Emergency contact.
- Relevant medical history and allergies.

## Module 4: Appointment Management

Develop an appointment booking system.

Features:

- Book new appointments.
- Select patient.
- Select doctor.
- Select appointment date.
- Select appointment time.
- Add appointment reason.
- Update appointment status.
- Cancel appointments.
- View today's appointments.
- View upcoming appointments.

Appointment statuses:

- Scheduled
- Confirmed
- Checked In
- Completed
- Cancelled
- No Show

**Important Business Logic:**

The system should prevent double booking for the same doctor and time slot.

## Module 5: Digital Prescription Management

Doctors should be able to create digital prescriptions.

Features:

- Select an existing patient.
- Add diagnosis.
- Add medicine name.
- Add dosage.
- Add frequency.
- Add duration.
- Add instructions.
- Save prescription.
- Generate downloadable PDF.
- View previous prescriptions.

The prescription should include clinic details, doctor details, patient details and consultation date.

For this educational project, use fictional patient data and sample prescriptions only.

## Module 6: Patient Follow-up Management

This is one of the most important modules of ClinicFlow.

Doctors should be able to schedule follow-ups for patients.

Features:

- Create follow-up reminders.
- Set follow-up date.
- Add follow-up reason.
- View pending follow-ups.
- View completed follow-ups.
- View overdue follow-ups.
- Mark follow-ups as completed.
- Maintain follow-up history.

Example:

A patient visits a dental clinic for treatment.

The doctor recommends another visit after seven days.

The receptionist schedules a follow-up in ClinicFlow.

The follow-up should automatically appear in the doctor's dashboard when it becomes relevant.

## Module 7: Billing and Payment Management

Develop a basic clinic billing system.

Features:

- Generate consultation bills.
- Add consultation fees.
- Record payments.
- Select payment methods.
- View payment history.
- View pending payments.
- Generate invoices.

Payment methods:

- Cash
- UPI
- Card
- Other

Do not implement real payment processing unless specifically assigned.

## Module 8: Clinic Analytics and Reports

Create a reporting dashboard.

Display:

- Total patients.
- New patients this month.
- Returning patients.
- Total appointments.
- Cancelled appointments.
- No-show appointments.
- Monthly revenue.

Use charts and graphs to display meaningful information.

# 5. UI/UX Requirements

Your application must have a professional and responsive design.

Required screens:

1. Login Page
2. Registration Page
3. Doctor Dashboard
4. Receptionist Dashboard
5. Admin Dashboard
6. Patient Listing Page
7. Add Patient Page
8. Patient Profile Page
9. Appointment Listing Page
10. Book Appointment Page
11. Prescription Management Page
12. Follow-up Management Page
13. Billing Page
14. Analytics Page
15. Profile and Settings Page

Design expectations:

- Professional healthcare-themed interface.
- Responsive layout.
- Sidebar navigation.
- Dashboard cards.
- Search and filtering.
- Proper form validation.
- Loading indicators.
- Error and success messages.
- Confirmation dialogs.
- Pagination where required.

# 6. Technical Requirements

### Frontend

- HTML5
- CSS3
- JavaScript
- React.js
- React Router
- Axios or Fetch API
- Tailwind CSS or Bootstrap
- Chart.js or Recharts

### Backend

- Node.js
- Express.js
- REST APIs
- JWT Authentication
- Middleware
- Proper error handling
- Input validation

### Database

- MongoDB
- Mongoose

### Other Requirements

- Git and GitHub for version control.
- Environment variables.
- Proper folder structure.
- API testing using Postman.
- Deployment of frontend and backend.

# 7. Suggested Database Collections

Students should design their database according to application requirements.

Suggested collections:

1. Users
2. Clinics
3. Patients
4. Appointments
5. Prescriptions
6. FollowUps
7. Payments
8. Notifications
9. AuditLogs

**Important:** Every clinic's records must be logically separated. A user from one clinic must not be able to access another clinic's patient information.

# 8. Important Business Logic Challenges

Students must implement the following scenarios:

**Challenge 1: Duplicate Appointment Prevention**

If a doctor already has an appointment at 10:00 AM, another appointment for the same doctor at the same time must not be accepted.

**Challenge 2: Patient History**

When a doctor opens a patient's profile, the doctor should be able to view previous appointments, consultations and prescriptions.

**Challenge 3: Follow-up Tracking**

If a follow-up date has passed and the follow-up is not completed, it should appear in the overdue follow-up section.

**Challenge 4: Role-Based Access**

A receptionist must not be allowed to create or edit prescriptions.

**Challenge 5: Dashboard Analytics**

Dashboard statistics must be calculated using actual MongoDB records.

**Challenge 6: Multi-Clinic Data Isolation**

A clinic must not be able to view or modify another clinic's data.

# 9. Development Phases

### Phase 1 – Planning and UI Design

- Understand the project requirements.
- Create application wireframes.
- Design the database schema.
- Prepare the project folder structure.
- Design the frontend layout.

### Phase 2 – Frontend Development

- Develop authentication pages.
- Develop dashboards.
- Develop patient management screens.
- Develop appointment screens.
- Develop prescription and follow-up screens.

### Phase 3 – Backend Development

- Configure Express server.
- Connect MongoDB.
- Develop authentication APIs.
- Develop patient CRUD APIs.
- Develop appointment APIs.
- Develop prescription APIs.
- Develop follow-up APIs.
- Develop billing and reporting APIs.

### Phase 4 – Integration

- Connect React frontend with backend APIs.
- Implement JWT authentication.
- Implement role-based access.
- Integrate all modules.
- Handle loading and error states.

### Phase 5 – Testing and Deployment

- Test APIs using Postman.
- Test application workflows.
- Validate business logic.
- Fix bugs.
- Deploy the application.
- Upload source code to GitHub.

# 10. Project Submission Requirements

Every student or team must submit:

1. Complete source code.
2. GitHub repository link.
3. Live deployed application link.
4. Database schema documentation.
5. API documentation.
6. Project screenshots.
7. Project presentation.
8. Working demonstration.

# 11. Evaluation Criteria

| Evaluation Area | Marks |
|---|---:|
| UI/UX Design | 10 |
| React Development | 15 |
| Backend Development | 15 |
| Database Design | 10 |
| Authentication & Authorization | 10 |
| Business Logic | 15 |
| API Integration | 10 |
| Testing & Deployment | 5 |
| Project Presentation | 10 |
| **Total** | **100** |

# 12. Bonus Features (Advanced Level)

Students who successfully complete the core application can implement:

- WhatsApp appointment reminders.
- Automated follow-up notifications.
- Real-time appointment queue using Socket.IO.
- Multiple doctor management.
- Clinic subscription plans.
- SaaS super-admin dashboard.
- Patient-facing appointment booking portal.
- Export reports to Excel and PDF.
- Advanced search and filtering.

# 13. Final Project Objective

By completing this project, students should be able to demonstrate their ability to develop a complete real-world MERN Stack application.

They should understand how to:

- Design and develop a complete frontend.
- Build REST APIs using Express.js.
- Design MongoDB database relationships.
- Implement authentication and authorization.
- Handle real-world business logic.
- Integrate frontend and backend.
- Deploy a full-stack application.
- Work with a product-oriented development approach.

**Final Challenge:**

Build ClinicFlow as if you are developing a real software product for a dental clinic. Your application should be professional enough to demonstrate to a real doctor.

Remember: A successful developer does not just write code. A successful developer understands a problem and builds a solution that people are willing to use.

**Build it. Test it. Present it. Make it real.**
