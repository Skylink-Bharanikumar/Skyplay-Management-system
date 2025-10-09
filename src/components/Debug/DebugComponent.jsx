// DebugComponent.jsx - Add this temporarily to see the actual role
import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

export default function DebugComponent() {
  const location = useLocation();
  
  useEffect(() => {
    console.log('Current role in localStorage:', localStorage.getItem('role'));
    console.log('Current path:', location.pathname);
    console.log('Token exists:', !!sessionStorage.getItem('token'));
  }, [location]);

  return null;
}