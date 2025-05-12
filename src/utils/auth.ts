
import { User, UserRole } from './types';
import { mockUsers } from './mockData';
import { toast } from 'sonner';

// Simulating authenticated user storage
let currentUser: User | null = null;

// Login function
export const login = (email: string, password: string): boolean => {
  // In a real app, this would validate against a backend
  // For demo purposes, we're using simple mock data
  const user = mockUsers.find(u => u.email === email);
  
  if (user) {
    // Simple password validation (in real app, would check hashed passwords)
    // For demo, any password works
    currentUser = user;
    localStorage.setItem('currentUser', JSON.stringify(user));
    return true;
  }
  
  return false;
};

// Logout function
export const logout = (): void => {
  currentUser = null;
  localStorage.removeItem('currentUser');
};

// Get current user
export const getCurrentUser = (): User | null => {
  if (currentUser) return currentUser;
  
  // Try to load from localStorage
  const storedUser = localStorage.getItem('currentUser');
  if (storedUser) {
    currentUser = JSON.parse(storedUser);
    return currentUser;
  }
  
  return null;
};

// Check if user has a specific role
export const hasRole = (role: UserRole): boolean => {
  const user = getCurrentUser();
  return user !== null && user.role === role;
};

// Authentication check
export const isAuthenticated = (): boolean => {
  return getCurrentUser() !== null;
};

// Protected route wrapper
export const requireAuthentication = (Component: React.ComponentType): React.ReactNode => {
  if (!isAuthenticated()) {
    toast.error('You must be logged in to view this page');
    return window.location.href = '/';
  }
  
  return <Component />;
};

// Role-based access control
export const requireRole = (Component: React.ComponentType, role: UserRole): React.ReactNode => {
  if (!isAuthenticated()) {
    toast.error('You must be logged in to view this page');
    return window.location.href = '/';
  }
  
  if (!hasRole(role)) {
    toast.error('You do not have permission to access this page');
    return window.location.href = '/dashboard';
  }
  
  return <Component />;
};
