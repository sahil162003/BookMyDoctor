import axios from 'axios';
import type {
  UserRegisterDto,
  UserLoginDto,
  DoctorRegisterDto,
  DoctorLoginDto,
  AdminLoginDto,
  AppointmentRegisterDto,
  CommentDto,
  LeaveRequestDto,
  ResponseDto,
} from '../types';

const API_BASE_URL = 'http://localhost:8801/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Response interceptor to handle errors globally
api.interceptors.response.use(
  (response) => response,
  (error) => {
    // Handle network errors
    if (!error.response) {
      error.userMessage = 'Network error. Please check your internet connection or ensure the server is running.';
      return Promise.reject(error);
    }

    // Extract error message from backend response
    const errorData = error.response.data;
    let userMessage = 'An error occurred. Please try again.';

    if (errorData) {
      // Handle ExceptionResponseDto format (from GlobalExceptionHandler)
      if (errorData.errorMsg) {
        userMessage = errorData.errorMsg;
      }
      // Handle ResponseDto format
      else if (errorData.status_Msg) {
        userMessage = errorData.status_Msg;
      }
      // Handle string error message
      else if (typeof errorData === 'string') {
        userMessage = errorData;
      }
      // Handle validation errors
      else if (errorData.message) {
        userMessage = errorData.message;
      }
    }

    error.userMessage = userMessage;
    return Promise.reject(error);
  }
);

// User APIs
export const userApi = {
  register: async (data: UserRegisterDto): Promise<ResponseDto> => {
    const response = await api.post('/userController/register', data);
    return response.data;
  },

  login: async (data: UserLoginDto): Promise<ResponseDto> => {
    const response = await api.post('/userController/login', data);
    return response.data;
  },

  searchDoctors: async (keyword: string): Promise<ResponseDto> => {
    const response = await api.get('/userController/search', {
      params: { keyword },
    });
    return response.data;
  },

  getAllDoctors: async (): Promise<ResponseDto> => {
    const response = await api.get('/userController/doctors/all');
    return response.data;
  },

  getMyAppointments: async (userId: number): Promise<ResponseDto> => {
    const response = await api.get(`/userController/user/${userId}/appointments`);
    return response.data;
  },
};

// Doctor APIs
export const doctorApi = {
  register: async (data: DoctorRegisterDto): Promise<ResponseDto> => {
    const response = await api.post('/doctorcontroller/add', data);
    return response.data;
  },

  login: async (data: DoctorLoginDto): Promise<ResponseDto> => {
    const response = await api.post('/doctorcontroller/login', data);
    return response.data;
  },

  getAppointments: async (doctorId: number): Promise<ResponseDto> => {
    const response = await api.get(`/doctorcontroller/doctor/${doctorId}/appointments`);
    return response.data;
  },

  applyLeave: async (doctorId: number, data: LeaveRequestDto): Promise<ResponseDto> => {
    const response = await api.post(`/doctorcontroller/doctor/${doctorId}/apply-leave`, data);
    return response.data;
  },

  getLeaves: async (doctorId: number): Promise<ResponseDto> => {
    const response = await api.get(`/doctorcontroller/doctor/${doctorId}/leaves`);
    return response.data;
  },
};

// Admin APIs
export const adminApi = {
  login: async (data: AdminLoginDto): Promise<ResponseDto> => {
    const response = await api.post('/admincontroller/login', data);
    return response.data;
  },

  approveLeave: async (leaveId: number): Promise<ResponseDto> => {
    const response = await api.put(`/admincontroller/leaves/${leaveId}/approve`);
    return response.data;
  },

  rejectLeave: async (leaveId: number): Promise<ResponseDto> => {
    const response = await api.put(`/admincontroller/leaves/${leaveId}/reject`);
    return response.data;
  },

  getDoctorComments: async (doctorId: number): Promise<ResponseDto> => {
    const response = await api.get(`/admincontroller/doctor/${doctorId}/comments`);
    return response.data;
  },

  getAllComments: async (): Promise<ResponseDto> => {
    const response = await api.get('/admincontroller/admin/all');
    return response.data;
  },

  getAllLeaves: async (): Promise<ResponseDto> => {
    const response = await api.get('/admincontroller/leaves/all');
    return response.data;
  },

  getAllDoctors: async (): Promise<ResponseDto> => {
    const response = await api.get('/admincontroller/doctors/all');
    return response.data;
  },

  deleteComment: async (commentId: number): Promise<ResponseDto> => {
    const response = await api.delete(`/admincontroller/comments/${commentId}/delete`);
    return response.data;
  },
};

// Appointment API
export const appointmentApi = {
  book: async (doctorId: number, userId: number, data: AppointmentRegisterDto): Promise<ResponseDto> => {
    const response = await api.post(`/appointments/book/${doctorId}/${userId}`, data);
    return response.data;
  },

  getBookedSlots: async (doctorId: number, date: string): Promise<ResponseDto> => {
    const response = await api.get(`/appointments/booked-slots/${doctorId}`, {
      params: { date },
    });
    return response.data;
  },
};

// Comment API
export const commentApi = {
  add: async (data: CommentDto): Promise<any> => {
    const response = await api.post('/commentcontroller/add', data);
    return response.data;
  },
};

export default api;
