# BookMyDoctor - Complete Application

A full-stack healthcare appointment booking system with separate dashboards for Users, Doctors, and Admins.

## Project Structure

```
BookMyDoctor/
├── src/                    # Backend (Spring Boot)
│   └── main/java/com/sc/
│       ├── controller/     # REST Controllers
│       ├── service/        # Business Logic
│       ├── entity/         # JPA Entities
│       ├── config/         # Configuration (CORS, etc.)
│       └── ...
├── frontend/              # Frontend (React + TypeScript)
│   ├── src/
│   │   ├── pages/         # Page Components
│   │   ├── components/    # Reusable Components
│   │   ├── services/      # API Service Layer
│   │   └── context/       # React Context (Auth)
│   └── ...
└── ...
```

## Features

### User Features
- User registration and login
- Search doctors by name, specialization, or city
- Book appointments with selected doctors
- View appointment history
- Add comments/reviews for doctors

### Doctor Features
- Doctor registration and login
- View scheduled appointments
- Apply for leaves
- View leave status

### Admin Features
- Admin login
- Approve/reject doctor leave requests
- View all comments
- View comments for specific doctors

## Tech Stack

### Backend
- Java 21
- Spring Boot 3.5.7
- Spring Data JPA
- MySQL
- Maven

### Frontend
- React 18
- TypeScript
- Vite
- React Router DOM
- Axios
- Tailwind CSS

## Prerequisites

- Java 21 or higher
- Node.js 16 or higher
- MySQL 8 or higher
- Maven
- npm or yarn

## Setup Instructions

### 1. Database Setup

1. Make sure MySQL is running on `localhost:3306`
2. Create a database user with:
   - Username: `root`
   - Password: `root`
3. The application will automatically create the database `Users` on first run (configured in `application.yaml`)

### 2. Backend Setup

1. Navigate to the project root:
```bash
cd BookMyDoctor
```

2. Build and run the backend:
```bash
./mvnw spring-boot:run
```

Or on Windows:
```bash
mvnw.cmd spring-boot:run
```

The backend will start on `http://localhost:8801`

### 3. Frontend Setup

1. Navigate to the frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

The frontend will start on `http://localhost:3000`

## API Endpoints

### User Endpoints
- `POST /api/userController/register` - Register a new user
- `POST /api/userController/login` - User login
- `GET /api/userController/search?keyword={keyword}` - Search doctors
- `GET /api/userController/user/{userId}/appointments` - Get user appointments

### Doctor Endpoints
- `POST /api/doctorcontroller/add` - Register a new doctor
- `POST /api/doctorcontroller/login` - Doctor login
- `GET /api/doctorcontroller/doctor/{doctorId}/appointments` - Get doctor appointments
- `POST /api/doctorcontroller/doctor/{doctorId}/apply-leave` - Apply for leave
- `GET /api/doctorcontroller/doctor/{doctorId}/leaves` - Get doctor leaves

### Admin Endpoints
- `POST /api/admincontroller/login` - Admin login
- `PUT /api/admincontroller/leaves/{leaveId}/approve` - Approve leave
- `PUT /api/admincontroller/leaves/{leaveId}/reject` - Reject leave
- `GET /api/admincontroller/doctor/{doctorId}/comments` - Get doctor comments
- `GET /api/admincontroller/admin/all` - Get all comments

### Appointment Endpoints
- `POST /api/appointments/book/{doctorId}/{userId}` - Book an appointment

### Comment Endpoints
- `POST /api/commentcontroller/add` - Add a comment

## Configuration

### Backend Configuration
- Database configuration: `src/main/resources/application.yaml`
- CORS is configured to allow requests from `http://localhost:3000`

### Frontend Configuration
- API base URL: `frontend/src/services/api.ts` (default: `http://localhost:8801/api`)
- Vite proxy configuration: `frontend/vite.config.ts`

## Usage

1. **As a User:**
   - Register at `/user/register`
   - Login at `/user/login`
   - Search for doctors and book appointments
   - View your appointment history
   - Add comments for doctors

2. **As a Doctor:**
   - Register at `/doctor/register`
   - Login at `/doctor/login`
   - View your scheduled appointments
   - Apply for leaves when needed

3. **As an Admin:**
   - Login at `/admin/login`
   - Approve/reject doctor leave requests
   - View and manage comments

## Development Notes

### Backend Changes Made
- Added `LoginResponseDto` to return user/doctor IDs in login responses
- Updated `UserService` and `DoctorService` to return IDs on login
- Added CORS configuration to allow frontend-backend communication

### Frontend Features
- Modern UI with Tailwind CSS
- Protected routes with role-based access control
- Persistent authentication using localStorage
- Error handling and loading states
- Responsive design

## Troubleshooting

1. **CORS Errors:**
   - Ensure CORS config is properly set in `CorsConfig.java`
   - Check that frontend is running on allowed origin (default: `http://localhost:3000`)

2. **Database Connection Issues:**
   - Verify MySQL is running
   - Check database credentials in `application.yaml`
   - Ensure database user has proper permissions

3. **Build Errors:**
   - Run `mvn clean install` for backend
   - Delete `node_modules` and run `npm install` for frontend

4. **Port Conflicts:**
   - Backend default: 8801 (change in `application.yaml`)
   - Frontend default: 3000 (change in `vite.config.ts`)

## License

This project is for educational purposes.

## Contributing

Feel free to submit issues and enhancement requests!
