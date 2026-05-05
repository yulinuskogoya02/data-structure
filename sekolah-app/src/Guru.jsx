import Layout from './Layout';
import { Plus, Edit, Trash2 } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useState, useEffect } from 'react';

function Guru() {
  const [guruList, setGuruList] = useState([]);

  useEffect(() => {
    const savedGuru = localStorage.getItem('dataGuru');
    if (savedGuru) {
      setGuruList(JSON.parse(savedGuru));
    } else {
      const initialGuru = [
        { nip: '198609262015051007', foto: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?ixlib=rb-1.2.1&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80', nama: 'Eko Yulianto SPd', telpon: '0721775658', agama: 'Islam', alamat: 'Talang TBS' },
        { nip: '198609262015051020', foto: 'https://ui-avatars.com/api/?name=Evi+Davitri&background=random', nama: 'Evi Davitri SPd', telpon: '0852325325', agama: 'Islam', alamat: 'Kemiling' },
        { nip: '198609262015051005', foto: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-1.2.1&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80', nama: 'Siswanto Kartiko SKom', telpon: '313252', agama: 'Islam', alamat: 'Kangkung Dalam' },
        { nip: '198609262015051008', foto: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?ixlib=rb-1.2.1&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80', nama: 'Iwan Setiawan SI', telpon: '4885265', agama: 'Kristen', alamat: 'Sukabumi' },
      ];
      localStorage.setItem('dataGuru', JSON.stringify(initialGuru));
      setGuruList(initialGuru);
    }
  }, []);

  const handleDelete = (nip) => {
    const updatedList = guruList.filter(guru => guru.nip !== nip);
    setGuruList(updatedList);
    localStorage.setItem('dataGuru', JSON.stringify(updatedList));
  };

  return (
    <Layout>
      <div className="p-4">
        <h2 className="mb-1">Guru</h2>
        <p className="text-muted mb-4 text-primary">
          <Link to="/dashboard" className="text-decoration-none">Home</Link> / Guru
        </p>

        <div className="card shadow-sm border-0">
          <div className="card-header bg-white py-3 d-flex justify-content-between align-items-center">
            <h6 className="m-0 font-weight-bold text-dark d-flex align-items-center">
              <span className="me-2">☰</span> Data Guru
            </h6>
            <Link to="/guru/tambah" className="btn btn-primary btn-sm d-flex align-items-center text-white text-decoration-none">
              <Plus size={16} className="me-1" /> Tambah Guru
            </Link>
          </div>
          
          <div className="card-body">
            <div className="d-flex justify-content-between align-items-center mb-3">
              <div className="d-flex align-items-center">
                <select className="form-select form-select-sm me-2" style={{width: '70px'}}>
                  <option value="10">10</option>
                  <option value="25">25</option>
                  <option value="50">50</option>
                </select>
                <span className="text-muted small">entries per page</span>
              </div>
              <div className="d-flex align-items-center">
                <input type="text" className="form-control form-control-sm" placeholder="Search..." />
              </div>
            </div>

            <div className="table-responsive">
              <table className="table table-bordered table-hover align-middle">
                <thead className="table-light text-center">
                  <tr>
                    <th>Foto</th>
                    <th>NIP</th>
                    <th>Nama</th>
                    <th>Telpon</th>
                    <th>Agama</th>
                    <th>Alamat</th>
                    <th>Operasi</th>
                  </tr>
                </thead>
                <tbody className="text-center">
                  {guruList.map((guru) => (
                    <tr key={guru.nip}>
                      <td>
                        <img 
                          src={guru.foto} 
                          alt={guru.nama} 
                          className="rounded-circle"
                          style={{ objectFit: 'cover' }}
                          width="40" 
                          height="40" 
                        />
                      </td>
                      <td>{guru.nip}</td>
                      <td className="text-start">{guru.nama}</td>
                      <td>{guru.telpon}</td>
                      <td>{guru.agama}</td>
                      <td className="text-start">{guru.alamat}</td>
                      <td>
                        <Link to={`/guru/edit/${guru.nip}`} className="btn btn-warning btn-sm me-1 text-white">
                          <Edit size={14} />
                        </Link>
                        <button 
                          className="btn btn-danger btn-sm"
                          onClick={() => handleDelete(guru.nip)}
                        >
                          <Trash2 size={14} />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
}

export default Guru;
