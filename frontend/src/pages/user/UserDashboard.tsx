import { useState, useEffect } from 'react';
import { useAuth } from '../../context/AuthContext';
import { userApi, appointmentApi, commentApi } from '../../services/api';
import type { Doctor, AppointmentRegisterDto, CommentDto } from '../../types';

const UserDashboard = () => {
  const { user, userId, logout } = useAuth();
  const [searchKeyword, setSearchKeyword] = useState('');
  const [doctors, setDoctors] = useState<Doctor[]>([]);
  const [appointments, setAppointments] = useState<any[]>([]);
  const [selectedDoctor, setSelectedDoctor] = useState<Doctor | null>(null);
  const [showBookingModal, setShowBookingModal] = useState(false);
  const [showCommentModal, setShowCommentModal] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [bookedSlots, setBookedSlots] = useState<string[]>([]);

  const [appointmentData, setAppointmentData] = useState<AppointmentRegisterDto>({
    patientName: '',
    patientEmail: '',
    patientPhone: '',
    patientAge: 0,
    patientSex: '',
    appointmentDate: '',
    appointmentTime: '',
  });

  const [commentData, setCommentData] = useState<CommentDto>({
    userId: userId || 0,
    doctorId: 0,
    message: '',
  });

  useEffect(() => {
    loadAllDoctors();
    if (userId) {
      loadAppointments();
    }
  }, [userId]);

  const loadAllDoctors = async () => {
    try {
      const response = await userApi.getAllDoctors();
      if (response.status_Code === '200' && Array.isArray(response.object)) {
        setDoctors(response.object);
      }
    } catch (err) {
      console.error('Failed to load doctors:', err);
    }
  };

  const loadAppointments = async () => {
    if (!userId) return;
    try {
      const response = await userApi.getMyAppointments(userId);
      if (response.status_Code === '200' && Array.isArray(response.object)) {
        setAppointments(response.object);
      }
    } catch (err) {
      console.error('Failed to load appointments:', err);
    }
  };

  const searchDoctors = async () => {
    if (!searchKeyword.trim()) {
      loadAllDoctors(); // If search is empty, load all doctors
      return;
    }
    setLoading(true);
    setError('');
    try {
      const response = await userApi.searchDoctors(searchKeyword);
      if (response.status_Code === '200' && Array.isArray(response.object)) {
        setDoctors(response.object);
      } else {
        setDoctors([]);
      }
    } catch (err: any) {
      setError('Failed to search doctors');
      setDoctors([]);
    } finally {
      setLoading(false);
    }
  };

  const getTodayDate = () => {
    const today = new Date();
    const year = today.getFullYear();
    const month = String(today.getMonth() + 1).padStart(2, '0');
    const day = String(today.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
  };

  // Time slots: 9 AM to 7 PM in 2-hour intervals
  const allTimeSlots = [
    { value: '09:00', label: '9:00 AM - 11:00 AM' },
    { value: '11:00', label: '11:00 AM - 1:00 PM' },
    { value: '13:00', label: '1:00 PM - 3:00 PM' },
    { value: '15:00', label: '3:00 PM - 5:00 PM' },
    { value: '17:00', label: '5:00 PM - 7:00 PM' },
  ];

  // Filter out booked slots
  const availableTimeSlots = allTimeSlots.filter(
    (slot) => !bookedSlots.includes(slot.value)
  );

  // Check if doctor is on leave (all slots are booked)
  const isDoctorOnLeave = bookedSlots.length === allTimeSlots.length && bookedSlots.length > 0;

  // Load booked slots when doctor and date are selected
  const loadBookedSlots = async () => {
    if (!selectedDoctor || !appointmentData.appointmentDate) {
      setBookedSlots([]);
      return;
    }

    try {
      const response = await appointmentApi.getBookedSlots(
        selectedDoctor.doctorId,
        appointmentData.appointmentDate
      );
      if (response.status_Code === '200' && Array.isArray(response.object)) {
        setBookedSlots(response.object);
        // Clear selected time if it's now booked
        if (response.object.includes(appointmentData.appointmentTime)) {
          setAppointmentData({ ...appointmentData, appointmentTime: '' });
        }
      }
    } catch (err) {
      console.error('Failed to load booked slots:', err);
      setBookedSlots([]);
    }
  };

  // Fetch booked slots when doctor or date changes
  useEffect(() => {
    loadBookedSlots();
  }, [selectedDoctor?.doctorId, appointmentData.appointmentDate]);

  const handleBookAppointment = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedDoctor || !userId) return;

    // Validate appointment date is not in the past
    if (appointmentData.appointmentDate && appointmentData.appointmentDate < getTodayDate()) {
      setError('Appointment date cannot be in the past. Please select today or a future date.');
      return;
    }

    // Validate time slot is selected
    if (!appointmentData.appointmentTime) {
      setError('Please select a time slot.');
      return;
    }

    // Validate time slot is one of the valid slots
    const validSlots = ['09:00', '11:00', '13:00', '15:00', '17:00'];
    if (!validSlots.includes(appointmentData.appointmentTime)) {
      setError('Please select a valid time slot between 9:00 AM and 7:00 PM.');
      return;
    }

    setLoading(true);
    setError('');
    try {
      await appointmentApi.book(selectedDoctor.doctorId, userId, appointmentData);
      setSuccess('Appointment booked successfully!');
      setShowBookingModal(false);
      loadAppointments();
      // Reset form
      setAppointmentData({
        patientName: '',
        patientEmail: '',
        patientPhone: '',
        patientAge: 0,
        patientSex: '',
        appointmentDate: '',
        appointmentTime: '',
      });
      setBookedSlots([]);
    } catch (err: any) {
      setError(err.response?.data?.errorMsg || err.response?.data?.status_Msg || err.response?.data?.message || 'Failed to book appointment');
    } finally {
      setLoading(false);
    }
  };

  const handleAddComment = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!userId) return;

    setLoading(true);
    setError('');
    try {
      await commentApi.add({ ...commentData, userId });
      setSuccess('Comment added successfully!');
      setShowCommentModal(false);
      setCommentData({ userId, doctorId: 0, message: '' });
    } catch (err: any) {
      setError('Failed to add comment');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <nav className="bg-white shadow-lg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16">
            <div className="flex items-center">
              <h1 className="text-2xl font-bold text-indigo-600">BookMyDoctor - User Dashboard</h1>
            </div>
            <div className="flex items-center space-x-4">
              <span className="text-gray-700">Welcome, {user?.name || user?.email}</span>
              <button
                onClick={logout}
                className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition"
              >
                Logout
              </button>
            </div>
          </div>
        </div>
      </nav>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {error && (
          <div className="mb-4 bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded">
            {error}
          </div>
        )}
        {success && (
          <div className="mb-4 bg-green-100 border border-green-400 text-green-700 px-4 py-3 rounded">
            {success}
          </div>
        )}

        {/* Search Section */}
        <div className="bg-white rounded-lg shadow-md p-6 mb-8">
          <h2 className="text-2xl font-bold mb-4">Search Doctors</h2>
          <div className="flex gap-4">
            <input
              type="text"
              placeholder="Search by name, specialization, or city..."
              className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
              value={searchKeyword}
              onChange={(e) => setSearchKeyword(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && searchDoctors()}
            />
            <button
              onClick={searchDoctors}
              disabled={loading}
              className="px-6 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition disabled:opacity-50"
            >
              {loading ? 'Searching...' : 'Search'}
            </button>
            {searchKeyword && (
              <button
                onClick={() => {
                  setSearchKeyword('');
                  loadAllDoctors();
                }}
                className="px-6 py-2 bg-gray-500 text-white rounded-lg hover:bg-gray-600 transition"
              >
                Clear
              </button>
            )}
          </div>
        </div>

        {/* Doctors List */}
        <div className="bg-white rounded-lg shadow-md p-6 mb-8">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-2xl font-bold">Available Doctors</h2>
            <button
              onClick={loadAllDoctors}
              className="px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition"
            >
              Refresh
            </button>
          </div>
          {doctors.length === 0 ? (
            <p className="text-gray-600">No doctors found. Please try searching again.</p>
          ) : (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
              {doctors.map((doctor) => (
                <div key={doctor.doctorId} className="border border-gray-200 rounded-lg p-4 hover:shadow-lg transition">
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">{doctor.doctorName}</h3>
                  <p className="text-gray-600 mb-1"><span className="font-medium">Specialization:</span> {doctor.specialization}</p>
                  <p className="text-gray-600 mb-1"><span className="font-medium">City:</span> {doctor.city}</p>
                  <p className="text-gray-600 mb-1"><span className="font-medium">Experience:</span> {doctor.experience} years</p>
                  <p className="text-gray-600 mb-4"><span className="font-medium">Fees:</span> ₹{doctor.fees}</p>
                  <div className="mt-4 flex gap-2">
                    <button
                      onClick={() => {
                        setSelectedDoctor(doctor);
                        setShowBookingModal(true);
                      }}
                      className="flex-1 px-4 py-2 bg-indigo-600 text-white rounded hover:bg-indigo-700 transition"
                    >
                      Book Appointment
                    </button>
                    <button
                      onClick={() => {
                        setCommentData({ ...commentData, doctorId: doctor.doctorId });
                        setShowCommentModal(true);
                      }}
                      className="flex-1 px-4 py-2 bg-green-600 text-white rounded hover:bg-green-700 transition"
                    >
                      Add Comment
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* My Appointments */}
        <div className="bg-white rounded-lg shadow-md p-6">
          <h2 className="text-2xl font-bold mb-4">My Appointments</h2>
          {appointments.length === 0 ? (
            <p className="text-gray-600">No appointments yet. Book your first appointment!</p>
          ) : (
            <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-gray-200">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Doctor</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Patient</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Date</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Time</th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  {appointments.map((apt, idx) => (
                    <tr key={idx}>
                      <td className="px-6 py-4 whitespace-nowrap">{apt.doctorName || 'N/A'}</td>
                      <td className="px-6 py-4 whitespace-nowrap">{apt.patientName || 'N/A'}</td>
                      <td className="px-6 py-4 whitespace-nowrap">{apt.appointmentDate || 'N/A'}</td>
                      <td className="px-6 py-4 whitespace-nowrap">{apt.appointmentTime || 'N/A'}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>

      {/* Booking Modal */}
      {showBookingModal && selectedDoctor && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-8 max-w-md w-full mx-4">
            <h3 className="text-2xl font-bold mb-4">Book Appointment with {selectedDoctor.doctorName}</h3>
            <form onSubmit={handleBookAppointment} className="space-y-4">
              <div>
                <label className="block text-sm font-medium mb-1">Patient Name</label>
                <input
                  type="text"
                  required
                  className="w-full px-3 py-2 border rounded"
                  value={appointmentData.patientName}
                  onChange={(e) => setAppointmentData({ ...appointmentData, patientName: e.target.value })}
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Patient Email</label>
                <input
                  type="email"
                  required
                  className="w-full px-3 py-2 border rounded"
                  value={appointmentData.patientEmail}
                  onChange={(e) => setAppointmentData({ ...appointmentData, patientEmail: e.target.value })}
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Patient Phone</label>
                <input
                  type="tel"
                  required
                  className="w-full px-3 py-2 border rounded"
                  value={appointmentData.patientPhone}
                  onChange={(e) => setAppointmentData({ ...appointmentData, patientPhone: e.target.value })}
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium mb-1">Age</label>
                  <input
                    type="number"
                    required
                    className="w-full px-3 py-2 border rounded"
                    value={appointmentData.patientAge || ''}
                    onChange={(e) => setAppointmentData({ ...appointmentData, patientAge: parseInt(e.target.value) })}
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1">Sex</label>
                  <select
                    required
                    className="w-full px-3 py-2 border rounded"
                    value={appointmentData.patientSex}
                    onChange={(e) => setAppointmentData({ ...appointmentData, patientSex: e.target.value })}
                  >
                    <option value="">Select</option>
                    <option value="Male">Male</option>
                    <option value="Female">Female</option>
                    <option value="Other">Other</option>
                  </select>
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Appointment Date</label>
                <input
                  type="date"
                  required
                  min={getTodayDate()}
                  className="w-full px-3 py-2 border rounded"
                  value={appointmentData.appointmentDate}
                  onChange={(e) => setAppointmentData({ ...appointmentData, appointmentDate: e.target.value })}
                />
                {isDoctorOnLeave && appointmentData.appointmentDate && (
                  <p className="mt-1 text-sm text-red-600">
                    Doctor is on approved leave on this date. Please select a different date.
                  </p>
                )}
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Appointment Time</label>
                <select
                  required
                  className="w-full px-3 py-2 border rounded"
                  value={appointmentData.appointmentTime}
                  onChange={(e) => setAppointmentData({ ...appointmentData, appointmentTime: e.target.value })}
                  disabled={!selectedDoctor || !appointmentData.appointmentDate}
                >
                  <option value="">
                    {!selectedDoctor || !appointmentData.appointmentDate
                      ? 'Please select doctor and date first'
                      : isDoctorOnLeave
                      ? 'Doctor is on leave - No appointments available'
                      : availableTimeSlots.length === 0
                      ? 'No available slots'
                      : 'Select a time slot'}
                  </option>
                  {availableTimeSlots.map((slot) => (
                    <option key={slot.value} value={slot.value}>
                      {slot.label}
                    </option>
                  ))}
                </select>
              </div>
              <div className="flex gap-4">
                <button
                  type="submit"
                  disabled={loading}
                  className="flex-1 px-4 py-2 bg-indigo-600 text-white rounded hover:bg-indigo-700 disabled:opacity-50"
                >
                  {loading ? 'Booking...' : 'Book Appointment'}
                </button>
                <button
                  type="button"
                  onClick={() => setShowBookingModal(false)}
                  className="flex-1 px-4 py-2 bg-gray-300 text-gray-700 rounded hover:bg-gray-400"
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Comment Modal */}
      {showCommentModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-8 max-w-md w-full mx-4">
            <h3 className="text-2xl font-bold mb-4">Add Comment</h3>
            <form onSubmit={handleAddComment} className="space-y-4">
              <div>
                <label className="block text-sm font-medium mb-1">Comment</label>
                <textarea
                  required
                  rows={4}
                  className="w-full px-3 py-2 border rounded"
                  value={commentData.message}
                  onChange={(e) => setCommentData({ ...commentData, message: e.target.value })}
                  placeholder="Enter your comment..."
                />
              </div>
              <div className="flex gap-4">
                <button
                  type="submit"
                  disabled={loading}
                  className="flex-1 px-4 py-2 bg-green-600 text-white rounded hover:bg-green-700 disabled:opacity-50"
                >
                  {loading ? 'Adding...' : 'Add Comment'}
                </button>
                <button
                  type="button"
                  onClick={() => setShowCommentModal(false)}
                  className="flex-1 px-4 py-2 bg-gray-300 text-gray-700 rounded hover:bg-gray-400"
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default UserDashboard;
