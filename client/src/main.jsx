import { createRoot } from 'react-dom/client';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import AuthPage from './pages/AuthPage';
import Dashboard from './pages/Dashboard';
import SessionForm from './pages/SessionForm';
import './style.css';

const Protected = ({ children }) => localStorage.getItem('token') ? children : <Navigate to="/login" replace />;

createRoot(document.getElementById('root')).render(
  <BrowserRouter>
    <Routes>
      <Route path="/login" element={<AuthPage key="login" />} />
      <Route path="/register" element={<AuthPage key="register" register />} />
      <Route path="/" element={<Protected><Dashboard /></Protected>} />
      <Route path="/add" element={<Protected><SessionForm /></Protected>} />
      <Route path="/edit/:id" element={<Protected><SessionForm /></Protected>} />
      <Route path="*" element={<Navigate to="/" />} />
    </Routes>
  </BrowserRouter>
);
