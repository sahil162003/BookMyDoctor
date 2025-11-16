import React, { createContext, useContext, useState, useEffect } from 'react';
import { userApi, doctorApi, adminApi } from '../services/api';
import type { AuthContextType, UserLoginDto, DoctorLoginDto, AdminLoginDto } from '../types';

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<any>(null);
  const [role, setRole] = useState<string | null>(localStorage.getItem('role'));
  const [userId, setUserId] = useState<number | null>(
    localStorage.getItem('userId') ? parseInt(localStorage.getItem('userId')!) : null
  );
  const [doctorId, setDoctorId] = useState<number | null>(
    localStorage.getItem('doctorId') ? parseInt(localStorage.getItem('doctorId')!) : null
  );

  useEffect(() => {
    // Check if user is already logged in
    const storedRole = localStorage.getItem('role');
    const storedUserId = localStorage.getItem('userId');
    const storedDoctorId = localStorage.getItem('doctorId');
    const storedUser = localStorage.getItem('user');

    if (storedRole && storedUser) {
      setRole(storedRole);
      setUserId(storedUserId ? parseInt(storedUserId) : null);
      setDoctorId(storedDoctorId ? parseInt(storedDoctorId) : null);
      setUser(JSON.parse(storedUser));
    }
  }, []);

  const login = async (email: string, password: string, userRole: string) => {
    let response;

    try {
      if (userRole === 'USER') {
        const loginData: UserLoginDto = { email, password };
        response = await userApi.login(loginData);
        if (response.status_Code === '201' && response.object) {
          const loginResponse = response.object as { id: number; name: string; message: string };
          if (loginResponse.id) {
            setUserId(loginResponse.id);
            localStorage.setItem('userId', loginResponse.id.toString());
          }
        }
      } else if (userRole === 'DOCTOR') {
        const loginData: DoctorLoginDto = { email, password };
        response = await doctorApi.login(loginData);
        if (response.status_Code === '200' && response.object) {
          const loginResponse = response.object as { id: number; name: string; message: string };
          if (loginResponse.id) {
            setDoctorId(loginResponse.id);
            localStorage.setItem('doctorId', loginResponse.id.toString());
          }
        }
      } else if (userRole === 'ADMIN') {
        const loginData: AdminLoginDto = { email, password };
        response = await adminApi.login(loginData);
      }

      if (response && (response.status_Code === '200' || response.status_Code === '201')) {
        setRole(userRole);
        const loginResponse = response.object as { id?: number; name?: string; message?: string } | string;
        const userName = typeof loginResponse === 'object' && loginResponse.name 
          ? loginResponse.name 
          : typeof loginResponse === 'string' 
          ? loginResponse 
          : email;
        
        setUser({ email, name: userName });
        localStorage.setItem('role', userRole);
        localStorage.setItem('user', JSON.stringify({ email, name: userName }));
      } else {
        throw new Error(response?.status_Msg || 'Login failed. Please check your credentials.');
      }
    } catch (error: any) {
      // Extract meaningful error message from axios error response
      let errorMessage = 'Login failed. Please check your credentials.';
      
      // Use userMessage from axios interceptor if available
      if (error?.userMessage) {
        errorMessage = error.userMessage;
      }
      // Handle ExceptionResponseDto format (from GlobalExceptionHandler)
      else if (error?.response?.data?.errorMsg) {
        errorMessage = error.response.data.errorMsg;
      }
      // Handle ResponseDto format
      else if (error?.response?.data?.status_Msg) {
        errorMessage = error.response.data.status_Msg;
      }
      // Handle string error message
      else if (typeof error?.response?.data === 'string') {
        errorMessage = error.response.data;
      }
      // Handle network errors
      else if (!error.response) {
        errorMessage = 'Unable to connect to the server. Please check your internet connection.';
      }
      // Use error message if available
      else if (error?.message) {
        errorMessage = error.message;
      }
      
      throw new Error(errorMessage);
    }
  };

  const logout = () => {
    setUser(null);
    setRole(null);
    setUserId(null);
    setDoctorId(null);
    localStorage.removeItem('role');
    localStorage.removeItem('user');
    localStorage.removeItem('userId');
    localStorage.removeItem('doctorId');
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        role,
        userId,
        doctorId,
        login,
        logout,
        isAuthenticated: !!role,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
