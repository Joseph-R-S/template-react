import { Navigate, Outlet, useLocation } from 'react-router-dom';
import { isDemoSession } from '../../utils/auth';

export default function ProtectedRoute() {
  const location = useLocation();

  if (!isDemoSession()) {
    return <Navigate to="/login" replace state={{ from: location }} />;
  }

  return <Outlet />;
}
