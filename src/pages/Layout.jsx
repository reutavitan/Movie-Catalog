import '../App.css';
import { Outlet, NavLink } from 'react-router';
import { useNavigate, Link } from 'react-router';
import { useAuth } from '../context/AuthContext';
function Layout() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  function handleLogout() {
    logout();
    navigate("/");
  }

  return (
    <>
      <nav>
        <NavLink
          to="/"
          end
          className={({ isActive }) => isActive ? 'active' : ''}
        >
          Home
        </NavLink>
        {' | '}
        <NavLink
          to="/movies"
          className={({ isActive }) => isActive ? 'active' : ''}
        >
          Movies
        </NavLink>
        {' | '}
        {user ? (
  <>
    <span>Welcome, {user.name}</span>
    <button onClick={handleLogout}>Logout</button>
  </>
) : (
  <Link to="/login">Login</Link>
)}
      </nav>

      <Outlet />
    </>
  );
}

export default Layout;