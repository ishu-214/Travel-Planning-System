
import { Navigate, Outlet } from 'react-router-dom';
import { useTravel } from '../context/TravelContext';

export default function AdminRoute() {
    const { user } = useTravel();

    const isAdmin =
        user?.id === 'USR-2041' &&
        user?.email?.toLowerCase() === 'admin@travelai.app' &&
        user?.role === 'Admin';

    if (!user) {
        return <Navigate to="/login" replace />;
    }

    if (!isAdmin) {
        return <Navigate to="/dashboard" replace />;
    }

    return <Outlet />;
}