import { useState, useEffect } from 'react';
import { useAuth } from '../../context/AuthContext';
import { adminApi } from '../../services/api';
import type { Doctor } from '../../types';

const AdminDashboard = () => {
  const { user, logout } = useAuth();
  const [comments, setComments] = useState<any[]>([]);
  const [leaves, setLeaves] = useState<any[]>([]);
  const [doctors, setDoctors] = useState<Doctor[]>([]);
  const [activeTab, setActiveTab] = useState<'leaves' | 'comments' | 'doctors'>('leaves');
  const [selectedDoctorId, setSelectedDoctorId] = useState<number | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  useEffect(() => {
    loadAllComments();
    loadAllLeaves();
  }, []);

  useEffect(() => {
    if (activeTab === 'leaves') {
      loadAllLeaves();
    } else if (activeTab === 'doctors') {
      loadAllDoctors();
    } else if (activeTab === 'comments') {
      loadAllComments();
    }
  }, [activeTab]);

  const loadAllDoctors = async () => {
    try {
      const response = await adminApi.getAllDoctors();
      if (response.status_Code === '200' && Array.isArray(response.object)) {
        setDoctors(response.object);
      }
    } catch (err) {
      console.error('Failed to load doctors:', err);
    }
  };

  const loadAllLeaves = async () => {
    try {
      const response = await adminApi.getAllLeaves();
      if (response.status_Code === '200' && Array.isArray(response.object)) {
        setLeaves(response.object);
      }
    } catch (err) {
      console.error('Failed to load leaves:', err);
    }
  };

  const loadAllComments = async () => {
    try {
      const response = await adminApi.getAllComments();
      if (response.status_Code === '200' && Array.isArray(response.object)) {
        setComments(response.object);
      }
    } catch (err) {
      console.error('Failed to load comments:', err);
    }
  };

  const loadDoctorComments = async (doctorId: number) => {
    try {
      const response = await adminApi.getDoctorComments(doctorId);
      if (response.status_Code === '200' && Array.isArray(response.object)) {
        setComments(response.object);
      }
    } catch (err) {
      console.error('Failed to load doctor comments:', err);
    }
  };

  const handleApproveLeave = async (leaveId: number) => {
    setLoading(true);
    setError('');
    setSuccess('');
    try {
      await adminApi.approveLeave(leaveId);
      setSuccess('Leave approved successfully!');
      loadAllLeaves(); // Reload leaves to refresh the list
    } catch (err: any) {
      setError(err.response?.data?.status_Msg || 'Failed to approve leave');
    } finally {
      setLoading(false);
    }
  };

  const handleRejectLeave = async (leaveId: number) => {
    setLoading(true);
    setError('');
    setSuccess('');
    try {
      await adminApi.rejectLeave(leaveId);
      setSuccess('Leave rejected successfully!');
      loadAllLeaves(); // Reload leaves to refresh the list
    } catch (err: any) {
      setError(err.response?.data?.status_Msg || 'Failed to reject leave');
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteComment = async (commentId: number) => {
    if (!window.confirm('Are you sure you want to delete this comment?')) {
      return;
    }

    setLoading(true);
    setError('');
    setSuccess('');
    try {
      await adminApi.deleteComment(commentId);
      setSuccess('Comment deleted successfully!');
      loadAllComments(); // Reload comments to refresh the list
    } catch (err: any) {
      setError(err.response?.data?.status_Msg || 'Failed to delete comment');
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
      <span className={`px-2 py-1 rounded text-sm font-medium ${statusClass[status as keyof typeof statusClass] || 'bg-gray-100 text-gray-800'}`}>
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
              <h1 className="text-2xl font-bold text-indigo-600">BookMyDoctor - Admin Dashboard</h1>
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

        {/* Tabs */}
        <div className="bg-white rounded-lg shadow-md mb-8">
          <div className="border-b border-gray-200">
            <nav className="-mb-px flex">
              <button
                onClick={() => setActiveTab('leaves')}
                className={`py-4 px-6 text-center border-b-2 font-medium text-sm ${
                  activeTab === 'leaves'
                    ? 'border-indigo-500 text-indigo-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}
              >
                Leave Requests
              </button>
              <button
                onClick={() => setActiveTab('comments')}
                className={`py-4 px-6 text-center border-b-2 font-medium text-sm ${
                  activeTab === 'comments'
                    ? 'border-indigo-500 text-indigo-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}
              >
                Comments
              </button>
              <button
                onClick={() => setActiveTab('doctors')}
                className={`py-4 px-6 text-center border-b-2 font-medium text-sm ${
                  activeTab === 'doctors'
                    ? 'border-indigo-500 text-indigo-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}
              >
                Doctors
              </button>
            </nav>
          </div>
        </div>

        {/* Leaves Tab */}
        {activeTab === 'leaves' && (
          <div className="bg-white rounded-lg shadow-md p-6">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-2xl font-bold">Leave Requests</h2>
              <button
                onClick={loadAllLeaves}
                className="px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition"
              >
                Refresh
              </button>
            </div>
            {leaves.length === 0 ? (
              <p className="text-gray-600">No leave requests found.</p>
            ) : (
              <div className="overflow-x-auto">
                <table className="min-w-full divide-y divide-gray-200">
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Doctor Name
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Doctor Email
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Start Date
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        End Date
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Reason
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Status
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Actions
                      </th>
                    </tr>
                  </thead>
                  <tbody className="bg-white divide-y divide-gray-200">
                    {leaves.map((leave) => (
                      <tr key={leave.leaveId} className="hover:bg-gray-50">
                        <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                          {leave.doctorName || 'N/A'}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                          {leave.doctorEmail || 'N/A'}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                          {leave.startDate || 'N/A'}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                          {leave.endDate || 'N/A'}
                        </td>
                        <td className="px-6 py-4 text-sm text-gray-500">
                          <div className="max-w-xs truncate" title={leave.reason}>
                            {leave.reason || 'N/A'}
                          </div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          {getStatusBadge(leave.status || 'PENDING')}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                          {leave.status === 'PENDING' && (
                            <div className="flex gap-2">
                              <button
                                onClick={() => handleApproveLeave(leave.leaveId)}
                                disabled={loading}
                                className="px-3 py-1 bg-green-600 text-white rounded hover:bg-green-700 transition disabled:opacity-50 disabled:cursor-not-allowed"
                              >
                                {loading ? 'Processing...' : 'Approve'}
                              </button>
                              <button
                                onClick={() => handleRejectLeave(leave.leaveId)}
                                disabled={loading}
                                className="px-3 py-1 bg-red-600 text-white rounded hover:bg-red-700 transition disabled:opacity-50 disabled:cursor-not-allowed"
                              >
                                {loading ? 'Processing...' : 'Reject'}
                              </button>
                            </div>
                          )}
                          {leave.status !== 'PENDING' && (
                            <span className="text-gray-400 text-xs">No actions</span>
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        )}

        {/* Comments Tab */}
        {activeTab === 'comments' && (
          <div className="bg-white rounded-lg shadow-md p-6">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-2xl font-bold">All Comments</h2>
              <div className="flex gap-4">
                <input
                  type="number"
                  placeholder="Doctor ID (optional)"
                  className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  value={selectedDoctorId || ''}
                  onChange={(e) => setSelectedDoctorId(e.target.value ? parseInt(e.target.value) : null)}
                />
                <button
                  onClick={() => {
                    if (selectedDoctorId) {
                      loadDoctorComments(selectedDoctorId);
                    } else {
                      loadAllComments();
                    }
                  }}
                  className="px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition"
                >
                  {selectedDoctorId ? 'View Doctor Comments' : 'View All Comments'}
                </button>
              </div>
            </div>
            {comments.length === 0 ? (
              <p className="text-gray-600">No comments found.</p>
            ) : (
              <div className="space-y-4">
                {comments.map((comment, idx) => (
                  <div key={comment.commentId || idx} className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition">
                    <div className="flex justify-between items-start mb-2">
                      <div className="flex-1">
                        {comment.userName && (
                          <p className="font-semibold text-gray-900">{comment.userName}</p>
                        )}
                        {comment.doctorName && (
                          <p className="text-sm text-gray-600">Doctor: {comment.doctorName}</p>
                        )}
                        {comment.doctorId && (
                          <p className="text-sm text-gray-500">Doctor ID: {comment.doctorId}</p>
                        )}
                      </div>
                      <div className="flex items-center gap-2">
                        {comment.createdAt && (
                          <span className="text-xs text-gray-500">{comment.createdAt}</span>
                        )}
                        {comment.commentId && (
                          <button
                            onClick={() => handleDeleteComment(comment.commentId)}
                            disabled={loading}
                            className="px-3 py-1 bg-red-600 text-white text-sm rounded hover:bg-red-700 transition disabled:opacity-50 disabled:cursor-not-allowed"
                          >
                            Delete
                          </button>
                        )}
                      </div>
                    </div>
                    <p className="text-gray-700">{comment.message || comment.comment}</p>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* Doctors Tab */}
        {activeTab === 'doctors' && (
          <div className="bg-white rounded-lg shadow-md p-6">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-2xl font-bold">All Doctors</h2>
              <button
                onClick={loadAllDoctors}
                className="px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition"
              >
                Refresh
              </button>
            </div>
            {doctors.length === 0 ? (
              <p className="text-gray-600">No doctors found.</p>
            ) : (
              <div className="overflow-x-auto">
                <table className="min-w-full divide-y divide-gray-200">
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Doctor ID
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Name
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Specialization
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        City
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Experience (Years)
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Fees (₹)
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Email
                      </th>
                    </tr>
                  </thead>
                  <tbody className="bg-white divide-y divide-gray-200">
                    {doctors.map((doctor) => (
                      <tr key={doctor.doctorId} className="hover:bg-gray-50">
                        <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                          {doctor.doctorId}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                          {doctor.doctorName}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                          {doctor.specialization}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                          {doctor.city}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                          {doctor.experience}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                          ₹{doctor.fees}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                          {doctor.email}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default AdminDashboard;
