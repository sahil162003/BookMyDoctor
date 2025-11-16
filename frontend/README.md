# BookMyDoctor Frontend

A modern React + TypeScript frontend for the BookMyDoctor application.

## Features

- **User Management**: Registration and login for users, doctors, and admins
- **Doctor Search**: Search doctors by name, specialization, or city
- **Appointment Booking**: Book appointments with selected doctors
- **Appointment Management**: View appointments for users and doctors
- **Leave Management**: Doctors can apply for leaves, admins can approve/reject
- **Comments System**: Users can add comments about doctors

## Tech Stack

- React 18
- TypeScript
- Vite
- React Router DOM
- Axios
- Tailwind CSS

## Prerequisites

- Node.js (v16 or higher)
- npm or yarn
- Backend server running on `http://localhost:8801`

## Installation

1. Navigate to the frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

## Running the Application

1. Make sure the backend server is running on port 8801.

2. Start the development server:
```bash
npm run dev
```

3. The application will be available at `http://localhost:3000`

## Building for Production

```bash
npm run build
```

The built files will be in the `dist` directory.

## Project Structure

```
frontend/
├── src/
│   ├── components/        # Reusable components
│   ├── context/          # React context (Auth)
│   ├── pages/            # Page components
│   │   ├── auth/        # Authentication pages
│   │   ├── user/        # User dashboard
│   │   ├── doctor/      # Doctor dashboard
│   │   └── admin/       # Admin dashboard
│   ├── services/         # API service layer
│   ├── types/           # TypeScript type definitions
│   ├── App.tsx          # Main app component
│   ├── main.tsx         # Entry point
│   └── index.css        # Global styles
├── public/              # Static assets
├── index.html          # HTML template
└── package.json        # Dependencies
```

## API Configuration

The frontend is configured to connect to the backend at `http://localhost:8801/api`.

You can modify the API base URL in `src/services/api.ts` if needed.

## Authentication

The application uses React Context for authentication state management. User sessions are persisted in localStorage.

**Note**: Currently, the backend login response doesn't include user/doctor IDs. You may need to:
1. Modify the backend to return IDs in login response, OR
2. Store email and use it to fetch user details after login

## Available Routes

- `/` - Home page
- `/user/login` - User login
- `/user/register` - User registration
- `/user/dashboard` - User dashboard
- `/doctor/login` - Doctor login
- `/doctor/register` - Doctor registration
- `/doctor/dashboard` - Doctor dashboard
- `/admin/login` - Admin login
- `/admin/dashboard` - Admin dashboard

## Notes

- The application uses Tailwind CSS for styling
- All API calls are handled through the service layer in `src/services/api.ts`
- Protected routes require authentication and role verification
- Error handling is implemented throughout the application

## Troubleshooting

1. **CORS Issues**: Make sure your backend has CORS enabled for `http://localhost:3000`
2. **API Connection**: Verify the backend is running on port 8801
3. **Build Errors**: Make sure all dependencies are installed correctly

## Contributing

Feel free to submit issues and enhancement requests!
