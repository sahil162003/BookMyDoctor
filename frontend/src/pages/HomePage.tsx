import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const HomePage = () => {
  const { isAuthenticated, role, logout } = useAuth();

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      <nav className="bg-white shadow-lg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16">
            <div className="flex items-center">
              <h1 className="text-2xl font-bold text-indigo-600">BookMyDoctor</h1>
            </div>
            <div className="flex items-center space-x-4">
              {isAuthenticated ? (
                <>
                  <Link
                    to={`/${role?.toLowerCase()}/dashboard`}
                    className="px-4 py-2 text-indigo-600 hover:text-indigo-800 font-medium"
                  >
                    Dashboard
                  </Link>
                  <button
                    onClick={logout}
                    className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition"
                  >
                    Logout
                  </button>
                </>
              ) : (
                <>
                  <Link
                    to="/user/login"
                    className="px-4 py-2 text-indigo-600 hover:text-indigo-800 font-medium"
                  >
                    User Login
                  </Link>
                  <Link
                    to="/doctor/login"
                    className="px-4 py-2 text-indigo-600 hover:text-indigo-800 font-medium"
                  >
                    Doctor Login
                  </Link>
                  <Link
                    to="/admin/login"
                    className="px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition"
                  >
                    Admin Login
                  </Link>
                </>
              )}
            </div>
          </div>
        </div>
      </nav>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="text-center">
          <h1 className="text-5xl font-bold text-gray-900 mb-6">
            Book Your Doctor Appointment Online
          </h1>
          <p className="text-xl text-gray-600 mb-12">
            Easy, Fast, and Reliable Healthcare Appointment System
          </p>

          <div className="grid md:grid-cols-3 gap-8 mt-16">
            <div className="bg-white p-8 rounded-xl shadow-lg">
              <div className="text-4xl mb-4">👤</div>
              <h3 className="text-2xl font-semibold mb-4">For Patients</h3>
              <p className="text-gray-600 mb-6">
                Search for doctors, book appointments, and manage your health records
              </p>
              <Link
                to="/user/register"
                className="inline-block px-6 py-3 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition"
              >
                Register as Patient
              </Link>
            </div>

            <div className="bg-white p-8 rounded-xl shadow-lg">
              <div className="text-4xl mb-4">👨‍⚕️</div>
              <h3 className="text-2xl font-semibold mb-4">For Doctors</h3>
              <p className="text-gray-600 mb-6">
                Manage appointments, view patient history, and apply for leaves
              </p>
              <Link
                to="/doctor/register"
                className="inline-block px-6 py-3 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition"
              >
                Register as Doctor
              </Link>
            </div>

            <div className="bg-white p-8 rounded-xl shadow-lg">
              <div className="text-4xl mb-4">🔧</div>
              <h3 className="text-2xl font-semibold mb-4">For Admins</h3>
              <p className="text-gray-600 mb-6">
                Manage the system, approve leaves, and monitor comments
              </p>
              <Link
                to="/admin/login"
                className="inline-block px-6 py-3 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition"
              >
                Admin Login
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HomePage;
