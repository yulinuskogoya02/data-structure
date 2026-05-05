import { useEffect } from 'react';
import { useNavigate, Link, useLocation } from 'react-router-dom';
import { 
  Gauge, 
  Users, 
  KeyRound, 
  GraduationCap, 
  BookOpen, 
  UserSquare2, 
  LogOut,
  Award
} from 'lucide-react';

function Layout({ children }) {
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    if (!localStorage.getItem('isAuthenticated')) {
      navigate('/login');
    }
  }, [navigate]);

  const handleLogout = () => {
    localStorage.removeItem('isAuthenticated');
    navigate('/login');
  };

  const isActive = (path) => {
    return location.pathname === path ? 'active' : '';
  };

  return (
    <div className="dashboard-container">
      {/* Top Navbar */}
      <nav className="navbar navbar-dark bg-dark px-3 py-2 sticky-top">
        <a className="navbar-brand d-flex align-items-center" href="#">
          <span className="ms-2">SMA Negeri 1 Ilaga</span>
        </a>
        <div className="d-flex align-items-center">
          <span className="text-white me-3 d-none d-md-inline">Admin</span>
          <button onClick={handleLogout} className="btn btn-outline-light btn-sm d-flex align-items-center">
            <LogOut size={16} className="me-1" /> Logout
          </button>
        </div>
      </nav>

      <div className="d-flex h-100" style={{ overflow: 'hidden' }}>
        {/* Sidebar */}
        <div className="sidebar bg-light border-end">
          <div className="nav-category mt-3">HOME</div>
          <Link to="/dashboard" className={`nav-link ${isActive('/dashboard')}`}>
            <Gauge size={18} className="me-2 text-primary" /> Dashboard
          </Link>
          
          <li className="nav-item mb-1 text-muted small fw-bold px-3 mt-3">ADMIN</li>
          <Link to="/user" className={`nav-link ${isActive('/user')}`}>
            <UserSquare2 size={18} className="me-2 text-primary" /> User
          </Link>
          <Link to="/ganti-password" className={`nav-link ${isActive('/ganti-password')}`}>
            <KeyRound size={18} className="me-2 text-primary" /> Ganti Password
          </Link>
          
          <div className="nav-category mt-3">DATA</div>
          <Link to="/siswa" className={`nav-link ${isActive('/siswa')}`}>
            <Users size={18} className="me-2 text-primary" /> Siswa
          </Link>
          <Link to="/guru" className={`nav-link ${isActive('/guru')}`}>
            <GraduationCap size={18} className="me-2 text-primary" /> Guru
          </Link>
          <Link to="/mapel" className={`nav-link ${isActive('/mapel')}`}>
            <BookOpen size={18} className="me-2 text-primary" /> Mata Pelajaran
          </Link>
          <Link to="/ujian" className={`nav-link ${isActive('/ujian')}`}>
            <Award size={18} className="me-2 text-primary" /> Ujian
          </Link>
          
          <div className="sidebar-footer">
            Logged in as:<br />
            <strong>Admin</strong>
          </div>
        </div>

        {/* Main Content */}
        <div className="main-content flex-grow-1 bg-light">
          {children}
        </div>
      </div>
    </div>
  );
}

export default Layout;
