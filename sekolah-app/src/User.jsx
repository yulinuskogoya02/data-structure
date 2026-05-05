import Layout from './Layout';
import { User as UserIcon, Edit, Trash2, Plus } from 'lucide-react';
import { Link } from 'react-router-dom';

function User() {
  return (
    <Layout>
      <div className="p-4" style={{ backgroundColor: '#f4f6f9', minHeight: '100vh' }}>
        <h2 className="mb-1">User</h2>
        <p className="text-muted mb-4 text-primary">
          <Link to="/dashboard" className="text-decoration-none">Home</Link> / User
        </p>

        <div className="card shadow-sm border-0">
          <div className="card-header bg-white py-3 d-flex justify-content-between align-items-center">
            <h6 className="m-0 font-weight-bold text-dark d-flex align-items-center">
              <span className="me-2">☰</span> Data Administrator
            </h6>
            <button className="btn btn-primary btn-sm d-flex align-items-center">
              <Plus size={16} className="me-1" /> Tambah User
            </button>
          </div>
          
          <div className="card-body">
            <div className="table-responsive">
              <table className="table table-bordered table-hover align-middle">
                <thead className="table-light text-center">
                  <tr>
                    <th style={{ width: '50px' }}>No</th>
                    <th>Username</th>
                    <th>Nama Lengkap</th>
                    <th>Level</th>
                    <th style={{ width: '120px' }}>Operasi</th>
                  </tr>
                </thead>
                <tbody className="text-center">
                  <tr>
                    <td>1</td>
                    <td>admin</td>
                    <td>Administrator Utama</td>
                    <td><span className="badge bg-success">Admin</span></td>
                    <td>
                      <button className="btn btn-warning btn-sm me-1 text-white">
                        <Edit size={14} />
                      </button>
                      <button className="btn btn-danger btn-sm">
                        <Trash2 size={14} />
                      </button>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
}

export default User;
