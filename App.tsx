
import React, { useState, useEffect, createContext, useContext } from 'react';
import { Role, User, AuthState } from './types';
import { INITIAL_USERS } from './constants';
import LoginPage from './components/auth/LoginPage';
import Dashboard from './components/dashboard/Dashboard';
import Sidebar from './components/layout/Sidebar';
import Header from './components/layout/Header';

interface AuthContextType {
  authState: AuthState;
  login: (username: string, password: string) => Promise<boolean>;
  logout: () => void;
  users: User[];
  setUsers: React.Dispatch<React.SetStateAction<User[]>>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used within AuthProvider');
  return context;
};

const App: React.FC = () => {
  const [authState, setAuthState] = useState<AuthState>({
    user: null,
    isAuthenticated: false,
    isLoading: true,
  });

  const [users, setUsers] = useState<User[]>(() => {
    const saved = localStorage.getItem('staffsync_users');
    return saved ? JSON.parse(saved) : INITIAL_USERS;
  });

  useEffect(() => {
    localStorage.setItem('staffsync_users', JSON.stringify(users));
  }, [users]);

  useEffect(() => {
    // Check for existing session
    const storedUser = localStorage.getItem('staffsync_current_user');
    if (storedUser) {
      setAuthState({
        user: JSON.parse(storedUser),
        isAuthenticated: true,
        isLoading: false,
      });
    } else {
      setAuthState(prev => ({ ...prev, isLoading: false }));
    }
  }, []);

  const login = async (username: string, password: string): Promise<boolean> => {
    // Simulation of API call
    const user = users.find(u => u.username === username && u.password === password);
    if (user) {
      const sessionUser = { ...user };
      delete sessionUser.password;
      localStorage.setItem('staffsync_current_user', JSON.stringify(sessionUser));
      setAuthState({
        user: sessionUser,
        isAuthenticated: true,
        isLoading: false,
      });
      return true;
    }
    return false;
  };

  const logout = () => {
    localStorage.removeItem('staffsync_current_user');
    setAuthState({
      user: null,
      isAuthenticated: false,
      isLoading: false,
    });
  };

  if (authState.isLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-slate-50">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600"></div>
      </div>
    );
  }

  return (
    <AuthContext.Provider value={{ authState, login, logout, users, setUsers }}>
      {!authState.isAuthenticated ? (
        <LoginPage />
      ) : (
        <div className="flex h-screen bg-slate-50 overflow-hidden">
          <Sidebar />
          <div className="flex-1 flex flex-col overflow-hidden">
            <Header />
            <main className="flex-1 overflow-x-hidden overflow-y-auto bg-slate-50 p-6">
              <Dashboard />
            </main>
          </div>
        </div>
      )}
    </AuthContext.Provider>
  );
};

export default App;
