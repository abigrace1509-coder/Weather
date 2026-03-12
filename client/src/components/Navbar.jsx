import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Navbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-primary mb-4">
      <div className="container">
        <Link className="navbar-brand fw-bold" to="/">
          SkyCast
        </Link>
        <div className="ms-auto d-flex align-items-center gap-3">
          {user && <span className="text-white">Hi, {user.name}</span>}
          {user && (
            <>
              <Link className="btn btn-outline-light btn-sm" to="/profile">
                Profile
              </Link>
              <button className="btn btn-warning btn-sm" onClick={handleLogout}>
                Logout
              </button>
            </>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
