import { Navigate } from 'react-router-dom';
import { isSessionValid } from '../../utils/session';

/**
 * Route auth guard. Checks session validity on every render.
 * Redirects to /login if session is expired or missing.
 */
const ProtectedRoute = ({ children }) => {
    if (!isSessionValid()) {
        return <Navigate to="/login" replace />;
    }
    return children;
};

export default ProtectedRoute;
