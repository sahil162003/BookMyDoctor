export interface UserRegisterDto {
  userName: string;
  phoneNumber: number;
  age: number;
  email: string;
  password: string;
  role: string;
}

export interface UserLoginDto {
  email: string;
  password: string;
}

export interface DoctorRegisterDto {
  doctorName: string;
  specialization: string;
  city: string;
  experience: number;
  fees: number;
  email: string;
  password: string;
}

export interface DoctorLoginDto {
  email: string;
  password: string;
}

export interface AdminLoginDto {
  email: string;
  password: string;
}

export interface AppointmentRegisterDto {
  patientName: string;
  patientEmail: string;
  patientPhone: string;
  patientAge: number;
  patientSex: string;
  appointmentDate: string;
  appointmentTime: string;
}

export interface CommentDto {
  userId: number;
  doctorId: number;
  message: string;
}

export interface LeaveRequestDto {
  startDate: string;
  endDate: string;
  reason: string;
}

export interface Doctor {
  doctorId: number;
  doctorName: string;
  specialization: string;
  city: string;
  experience: number;
  fees: number;
  email: string;
}

export interface ResponseDto {
  status_Code: string;
  status_Msg: string;
  object: any;
}

export interface AuthContextType {
  user: any;
  role: string | null;
  userId: number | null;
  doctorId: number | null;
  login: (email: string, password: string, role: string) => Promise<void>;
  logout: () => void;
  isAuthenticated: boolean;
}
