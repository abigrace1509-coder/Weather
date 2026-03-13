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
    <nav className="navbar navbar-expand-lg navbar-dark navbar-gradient mb-4">
      <div className="container">
        <Link className="navbar-brand fw-bold" to="/">
          🌤️ SkyCast
        </Link>
        <div className="ms-auto d-flex align-items-center gap-3">
          {user && <span className="text-white fw-semibold">Hi, {user.name}</span>}
          {user && (
            <>
              <Link className="btn btn-light btn-sm pill-btn" to="/profile">
                Profile
              </Link>
              <button className="btn btn-warning btn-sm pill-btn" onClick={handleLogout}>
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
