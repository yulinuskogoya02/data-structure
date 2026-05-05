import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

function Login() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState(false);
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();
    if (username === 'admin' && password === 'admin123') {
      localStorage.setItem('isAuthenticated', 'true');
      navigate('/dashboard');
    } else {
      setError(true);
    }
  };

  return (
    <div 
      className="d-flex justify-content-center align-items-center" 
      style={{
        minHeight: '100vh',
        backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.2), rgba(0, 0, 0, 0.2)), url('/bg-new.png')`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundRepeat: 'no-repeat'
      }}
    >
      <div 
        className="card border-0" 
        style={{ 
          width: '100%', 
          maxWidth: '380px', 
          backgroundColor: 'rgba(20, 20, 30, 0.85)', 
          backdropFilter: 'blur(10px)',
          borderRadius: '8px',
          boxShadow: '0 8px 32px 0 rgba(0, 0, 0, 0.5)'
        }}
      >
        <div className="card-body p-4 p-md-5">
          <div className="text-center mb-5">
            <h2 className="fw-bold text-white tracking-wider" style={{ letterSpacing: '2px' }}>LOGIN</h2>
            <div style={{ height: '2px', width: '100%', backgroundColor: '#8a2be2', marginTop: '15px' }}></div>
          </div>
          
          {error && (
            <div className="alert alert-danger p-2 text-center" style={{ fontSize: '14px' }} role="alert">
              Username / Password salah!
            </div>
          )}

          <form onSubmit={handleLogin}>
            <div className="mb-4 position-relative">
              <label className="text-white-50 small mb-1" style={{ fontSize: '12px' }}>Username</label>
              <input 
                type="text" 
                className="form-control text-white shadow-none px-0" 
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                required 
                autoFocus
                style={{ 
                  backgroundColor: 'transparent', 
                  border: 'none', 
                  borderBottom: '2px solid #8a2be2',
                  borderRadius: '0',
                  fontWeight: 'bold'
                }}
              />
            </div>
            <div className="mb-5 position-relative">
              <label className="text-white-50 small mb-1" style={{ fontSize: '12px' }}>Password</label>
              <input 
                type="password" 
                className="form-control text-white shadow-none px-0" 
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required 
                style={{ 
                  backgroundColor: 'transparent', 
                  border: 'none', 
                  borderBottom: '2px solid #8a2be2',
                  borderRadius: '0',
                  letterSpacing: '3px',
                  fontWeight: 'bold'
                }}
              />
            </div>
            <button 
              type="submit" 
              className="btn w-100 p-2 text-white" 
              style={{ 
                backgroundColor: '#7b2cbf', 
                borderRadius: '20px',
                fontWeight: '500',
                letterSpacing: '1px',
                boxShadow: '0 4px 15px rgba(123, 44, 191, 0.4)'
              }}
            >
              Log in
            </button>
          </form>
          
          <div className="text-center mt-4" style={{fontSize: '13px'}}>
            <span className="text-white-50">Belum punya akun? </span>
            <a href="#" className="text-white text-decoration-underline">Register di sini</a>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Login;
