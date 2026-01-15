
export enum Role {
  ADMIN = 'ADMIN',
  STAFF = 'STAFF'
}

export interface User {
  id: string;
  username: string;
  fullName: string;
  role: Role;
  password?: string; // Only for initial setup/mocking
  email: string;
  department: string;
  joinedDate: string;
}

export interface AttendanceRecord {
  id: string;
  userId: string;
  date: string; // ISO Date String (YYYY-MM-DD)
  checkIn: string; // ISO Date String
  checkOut: string | null; // ISO Date String
  status: 'PRESENT' | 'LATE' | 'ABSENT';
  location?: {
    latitude: number;
    longitude: number;
  };
}

export interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
}
