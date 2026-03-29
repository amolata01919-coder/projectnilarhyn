import { Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import Login from './auth/Login';

export default function Home() {
  const { user } = useAuth();

  // If already logged in, redirect to their dashboard
  if (user) {
    if (user.role === 'farmer') return <Navigate to="/dashboard/farmer" />;
    if (user.role === 'admin')  return <Navigate to="/dashboard/admin" />;
    return <Navigate to="/dashboard/buyer" />;
  }

  // Show login page as home
  return <Login />;
}