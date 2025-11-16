import { useState, useEffect } from 'react';
import { useAuth } from '../../context/AuthContext';
import { doctorApi } from '../../services/api';
import type { LeaveRequestDto } from '../../types';

const DoctorDashboard = () => {
  const { user, doctorId, logout } = useAuth();
  const [appointments, setAppointments] = useState<any[]>([]);
  const [leaves, setLeaves] = useState<any[]>([]);
  const [showLeaveModal, setShowLeaveModal] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const [leaveData, setLeaveData] = useState<LeaveRequestDto>({
    startDate: '',
    endDate: '',
    reason: '',
  });

  useEffect(() => {
    if (doctorId) {
      loadAppointments();
      loadLeaves();
    }
  }, [doctorId]);

  const loadAppointments = async () => {
    if (!doctorId) return;
    try {
      const response = await doctorApi.getAppointments(doctorId);
      if (response.status_Code === '200' && Array.isArray(response.object)) {
        setAppointments(response.object);
      }
    } catch (err) {
      console.error('Failed to load appointments:', err);
    }
  };

  const loadLeaves = async () => {
    if (!doctorId) return;
    try {
      const response = await doctorApi.getLeaves(doctorId);
      if (response.status_Code === '200' && Array.isArray(response.object)) {
        setLeaves(response.object);
      }
    } catch (err) {
      console.error('Failed to load leaves:', err);
    }
  };

  const getTodayDate = () => {
    const today = new Date();
    const year = today.getFullYear();
    const month = String(today.getMonth() + 1).padStart(2, '0');
    const day = String(today.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
  };

  const handleApplyLeave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!doctorId) return;

    // Validate start date is not in the past
    if (leaveData.startDate && leaveData.startDate < getTodayDate()) {
      setError('Leave start date cannot be in the past. Please select today or a future date.');
      return;
    }

    // Validate end date is not before start date
    if (leaveData.startDate && leaveData.endDate && leaveData.endDate < leaveData.startDate) {
      setError('End date cannot be before start date.');
      return;
    }

    setLoading(true);
    setError('');
    try {
      await doctorApi.applyLeave(doctorId, leaveData);
      setSuccess('Leave applied successfully!');
      setShowLeaveModal(false);
      loadLeaves();
      setLeaveData({ startDate: '', endDate: '', reason: '' });
    } catch (err: any) {
      setError(err.response?.data?.errorMsg || err.response?.data?.status_Msg || 'Failed to apply leave');
    } finally {
      setLoading(false);
    }
  };

  const getStatusBadge = (status: string) => {
    const statusClass = {
      PENDING: 'bg-yellow-100 text-yellow-800',
      APPROVED: 'bg-green-100 text-green-800',
      REJECTED: 'bg-red-100 text-red-800',
    };
    return (
      <span className={`px-2 py-1 rounded text-sm ${statusClass[status as keyof typeof statusClass] || 'bg-gray-100'}`}>
        {status}
      </span>
    );
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <nav className="bg-white shadow-lg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16">
            <div className="flex items-center">
              <h1 className="text-2xl font-bold text-indigo-600">BookMyDoctor - Doctor Dashboard</h1>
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

        {/* Appointments Section */}
        <div className="bg-white rounded-lg shadow-md p-6 mb-8">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-2xl font-bold">My Appointments</h2>
            <button
              onClick={loadAppointments}
              className="px-4 py-2 bg-indigo-600 text-white rounded hover:bg-indigo-700 transition"
            >
              Refresh
            </button>
          </div>
          {appointments.length === 0 ? (
            <p className="text-gray-600">No appointments scheduled yet.</p>
          ) : (
            <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-gray-200">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Patient Name</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Email</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Phone</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Date</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Time</th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  {appointments.map((apt, idx) => (
                    <tr key={idx}>
                      <td className="px-6 py-4 whitespace-nowrap">{apt.patientName || 'N/A'}</td>
                      <td className="px-6 py-4 whitespace-nowrap">{apt.patientEmail || 'N/A'}</td>
                      <td className="px-6 py-4 whitespace-nowrap">{apt.userPhoneNumber || apt.patientPhone || 'N/A'}</td>
                      <td className="px-6 py-4 whitespace-nowrap">{apt.appointmentDate || 'N/A'}</td>
                      <td className="px-6 py-4 whitespace-nowrap">{apt.appointmentTime || 'N/A'}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>

        {/* Leave Management Section */}
        <div className="bg-white rounded-lg shadow-md p-6">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-2xl font-bold">Leave Management</h2>
            <button
              onClick={() => setShowLeaveModal(true)}
              className="px-4 py-2 bg-green-600 text-white rounded hover:bg-green-700 transition"
            >
              Apply for Leave
            </button>
          </div>
          {leaves.length === 0 ? (
            <p className="text-gray-600">No leave requests yet.</p>
          ) : (
            <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-gray-200">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Start Date</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">End Date</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Reason</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Status</th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  {leaves.map((leave, idx) => (
                    <tr key={idx}>
                      <td className="px-6 py-4 whitespace-nowrap">{leave.startDate || 'N/A'}</td>
                      <td className="px-6 py-4 whitespace-nowrap">{leave.endDate || 'N/A'}</td>
                      <td className="px-6 py-4">{leave.reason || 'N/A'}</td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        {getStatusBadge(leave.status || 'PENDING')}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>

      {/* Leave Modal */}
      {showLeaveModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-8 max-w-md w-full mx-4">
            <h3 className="text-2xl font-bold mb-4">Apply for Leave</h3>
            <form onSubmit={handleApplyLeave} className="space-y-4">
              <div>
                <label className="block text-sm font-medium mb-1">Start Date</label>
                <input
                  type="date"
                  required
                  min={getTodayDate()}
                  className="w-full px-3 py-2 border rounded"
                  value={leaveData.startDate}
                  onChange={(e) => setLeaveData({ ...leaveData, startDate: e.target.value })}
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">End Date</label>
                <input
                  type="date"
                  required
                  min={leaveData.startDate || getTodayDate()}
                  className="w-full px-3 py-2 border rounded"
                  value={leaveData.endDate}
                  onChange={(e) => setLeaveData({ ...leaveData, endDate: e.target.value })}
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Reason</label>
                <textarea
                  required
                  rows={4}
                  className="w-full px-3 py-2 border rounded"
                  value={leaveData.reason}
                  onChange={(e) => setLeaveData({ ...leaveData, reason: e.target.value })}
                  placeholder="Enter reason for leave..."
                />
              </div>
              <div className="flex gap-4">
                <button
                  type="submit"
                  disabled={loading}
                  className="flex-1 px-4 py-2 bg-green-600 text-white rounded hover:bg-green-700 disabled:opacity-50"
                >
                  {loading ? 'Submitting...' : 'Apply Leave'}
                </button>
                <button
                  type="button"
                  onClick={() => setShowLeaveModal(false)}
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

export default DoctorDashboard;
