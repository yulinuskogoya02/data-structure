import Layout from './Layout';
import { Plus, Search, Edit, Trash2 } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useState, useEffect } from 'react';

function Siswa() {
  const [siswaList, setSiswaList] = useState([]);

  useEffect(() => {
    const savedSiswa = localStorage.getItem('dataSiswa');
    if (savedSiswa) {
      setSiswaList(JSON.parse(savedSiswa));
    } else {
      const initialSiswa = [
        { no: 1, foto: 'https://ui-avatars.com/api/?name=Umi+Nurhasanah&background=random', nis: 'NIS001', nama: 'Umi Nurhasanah', kelas: 'XII', jurusan: 'Kimia Industri', alamat: 'Panjang' },
        { no: 2, foto: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?ixlib=rb-1.2.1&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80', nis: 'NIS002', nama: 'Rangga Antoni', kelas: 'XII', jurusan: 'Kimia Analis', alamat: 'Tanjung Karang' },
        { no: 3, foto: 'https://ui-avatars.com/api/?name=Diah+Fauziah&background=random', nis: 'NIS003', nama: 'Diah Fauziah', kelas: 'XII', jurusan: 'Kimia Industri', alamat: 'Jagabaya' },
        { no: 4, foto: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-1.2.1&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80', nis: 'NIS004', nama: 'Alfin Sanjaya', kelas: 'XII', jurusan: 'Kimia Analis', alamat: 'Tirtayasa Sukabumi' },
      ];
      localStorage.setItem('dataSiswa', JSON.stringify(initialSiswa));
      setSiswaList(initialSiswa);
    }
  }, []);

  const handleDelete = (no) => {
    const updatedList = siswaList.filter(siswa => siswa.no !== no);
    setSiswaList(updatedList);
    localStorage.setItem('dataSiswa', JSON.stringify(updatedList));
  };

  return (
    <Layout>
      <div className="p-4">
        <h2 className="mb-1">Siswa</h2>
        <p className="text-muted mb-4 text-primary">
          <a href="/dashboard" className="text-decoration-none">Home</a> / Siswa
        </p>

        <div className="card shadow-sm border-0">
          <div className="card-header bg-white py-3 d-flex justify-content-between align-items-center">
            <h6 className="m-0 font-weight-bold text-dark d-flex align-items-center">
              <span className="me-2">☰</span> Data Siswa
            </h6>
            <Link to="/siswa/tambah" className="btn btn-primary btn-sm d-flex align-items-center text-white text-decoration-none">
              <Plus size={16} className="me-1" /> Tambah Siswa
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
                    <th>No</th>
                    <th>Foto</th>
                    <th>NIS</th>
                    <th>Nama</th>
                    <th>Kelas</th>
                    <th>Jurusan</th>
                    <th>Alamat</th>
                    <th>Operasi</th>
                  </tr>
                </thead>
                <tbody className="text-center">
                  {siswaList.map((siswa) => (
                    <tr key={siswa.no}>
                      <td>{siswa.no}</td>
                      <td>
                        <img 
                          src={siswa.foto} 
                          alt={siswa.nama} 
                          className="rounded-circle"
                          style={{ objectFit: 'cover' }}
                          width="40" 
                          height="40" 
                        />
                      </td>
                      <td>{siswa.nis}</td>
                      <td className="text-start">{siswa.nama}</td>
                      <td>{siswa.kelas}</td>
                      <td>{siswa.jurusan}</td>
                      <td className="text-start">{siswa.alamat}</td>
                      <td>
                        <Link to={`/siswa/edit/${siswa.no}`} className="btn btn-warning btn-sm me-1 text-white">
                          <Edit size={14} />
                        </Link>
                        <button 
                          className="btn btn-danger btn-sm"
                          onClick={() => handleDelete(siswa.no)}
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

export default Siswa;
