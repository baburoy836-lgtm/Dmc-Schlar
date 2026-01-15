
import { Role, User } from './types';

export const INITIAL_USERS: User[] = [
  {
    id: '1',
    username: 'admin',
    fullName: 'System Administrator',
    role: Role.ADMIN,
    password: 'admin123',
    email: 'admin@staffsync.com',
    department: 'Management',
    joinedDate: '2023-01-01'
  },
  {
    id: '2',
    username: 'john_doe',
    fullName: 'John Doe',
    role: Role.STAFF,
    password: 'staff123',
    email: 'john@staffsync.com',
    department: 'Engineering',
    joinedDate: '2023-05-15'
  },
  {
    id: '3',
    username: 'jane_smith',
    fullName: 'Jane Smith',
    role: Role.STAFF,
    password: 'staff123',
    email: 'jane@staffsync.com',
    department: 'Marketing',
    joinedDate: '2023-06-20'
  }
];

export const DEPARTMENTS = ['Engineering', 'Marketing', 'Sales', 'Human Resources', 'Finance', 'Management'];
