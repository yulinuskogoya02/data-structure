import { useState } from 'react';
import { Link } from 'react-router-dom';
import { KeyRound, Save } from 'lucide-react';
import Layout from './Layout';

function GantiPassword() {
  const [formData, setFormData] = useState({
    passwordLama: '',
    passwordBaru: '',
    konfirmasiPassword: ''
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (formData.passwordBaru !== formData.konfirmasiPassword) {
      alert("Password baru dan konfirmasi tidak cocok!");
      return;
    }
    alert("Password berhasil diubah (Simulasi)!");
    setFormData({ passwordLama: '', passwordBaru: '', konfirmasiPassword: '' });
  };

  return (
    <Layout>
      <div className="p-4" style={{ backgroundColor: '#f4f6f9', minHeight: '100vh' }}>
        <h2 className="mb-1">Ganti Password</h2>
        <p className="text-muted mb-4">
          <Link to="/dashboard" className="text-decoration-none">Home</Link> / Ganti Password
        </p>

        <div className="row">
          <div className="col-md-6">
            <div className="card shadow-sm border-0">
              <div className="card-header bg-white py-3">
                <h6 className="m-0 font-weight-bold text-dark d-flex align-items-center">
                  <KeyRound size={18} className="me-2" /> Form Ganti Password
                </h6>
              </div>
              
              <div className="card-body">
                <form onSubmit={handleSubmit}>
                  <div className="mb-3">
                    <label className="form-label">Password Lama</label>
                    <input 
                      type="password" 
                      className="form-control" 
                      name="passwordLama"
                      value={formData.passwordLama}
                      onChange={handleInputChange}
                      required
                    />
                  </div>
                  <div className="mb-3">
                    <label className="form-label">Password Baru</label>
                    <input 
                      type="password" 
                      className="form-control" 
                      name="passwordBaru"
                      value={formData.passwordBaru}
                      onChange={handleInputChange}
                      required
                    />
                  </div>
                  <div className="mb-4">
                    <label className="form-label">Konfirmasi Password Baru</label>
                    <input 
                      type="password" 
                      className="form-control" 
                      name="konfirmasiPassword"
                      value={formData.konfirmasiPassword}
                      onChange={handleInputChange}
                      required
                    />
                  </div>
                  
                  <button type="submit" className="btn btn-primary d-flex align-items-center">
                    <Save size={16} className="me-2" /> Simpan Perubahan
                  </button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
}

export default GantiPassword;
