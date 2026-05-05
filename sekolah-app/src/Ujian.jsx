import Layout from './Layout';
import { Plus, ChevronDown, Search } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useState, useEffect } from 'react';

function Ujian() {
  const [ujianList, setUjianList] = useState([]);
  const [showDropdown, setShowDropdown] = useState(false);

  useEffect(() => {
    const savedUjian = localStorage.getItem('dataUjian');
    if (savedUjian) {
      setUjianList(JSON.parse(savedUjian));
    } else {
      const initialUjian = [
        { noUjian: 'UTS-001', nis: 'NIS001', jurusan: 'Kimia Industri', terendah: 50, tertinggi: 70, rata: 60, hasil: 'LULUS' },
        { noUjian: 'UTS-002', nis: 'NIS002', jurusan: 'Kimia Analis', terendah: 50, tertinggi: 75, rata: 66, hasil: 'LULUS' },
        { noUjian: 'UTS-003', nis: 'NIS003', jurusan: 'Kimia Industri', terendah: 50, tertinggi: 70, rata: 63, hasil: 'LULUS' },
        { noUjian: 'UTS-004', nis: 'NIS004', jurusan: 'Kimia Analis', terendah: 55, tertinggi: 75, rata: 69, hasil: 'LULUS' },
        { noUjian: 'UTS-006', nis: 'NIS006', jurusan: 'Kimia Analis', terendah: 50, tertinggi: 65, rata: 57, hasil: 'GAGAL' },
        { noUjian: 'UTS-007', nis: 'NIS007', jurusan: 'Kimia Industri', terendah: 55, tertinggi: 70, rata: 64, hasil: 'LULUS' },
      ];
      localStorage.setItem('dataUjian', JSON.stringify(initialUjian));
      setUjianList(initialUjian);
    }
  }, []);

  return (
    <Layout>
      <div className="p-4" onClick={() => showDropdown && setShowDropdown(false)}>
        <h2 className="mb-1">Ujian</h2>
        <p className="text-muted mb-4 text-primary">
          <Link to="/dashboard" className="text-decoration-none">Home</Link> / Ujian
        </p>

        <div className="card shadow-sm border-0">
          <div className="card-header bg-white py-3 d-flex justify-content-between align-items-center">
            <h6 className="m-0 font-weight-bold text-dark d-flex align-items-center">
              <span className="me-2">☰</span> Data Ujian
            </h6>
            <div className="d-flex position-relative">
              <div className="me-2">
                <button 
                  type="button" 
                  className="btn btn-primary btn-sm d-flex align-items-center"
                  onClick={(e) => { e.stopPropagation(); setShowDropdown(!showDropdown); }}
                >
                  Cetak <ChevronDown size={14} className="ms-1" />
                </button>
                {showDropdown && (
                  <div className="dropdown-menu show position-absolute" style={{ top: '100%', right: '120px', zIndex: 1000 }}>
                    <Link className="dropdown-item py-2" to="/ujian/cetak-hasil" target="_blank">
                      <Search size={14} className="me-2" /> Hasil Ujian
                    </Link>
                    <Link className="dropdown-item py-2" to="/ujian/cetak-nilai" target="_blank">
                      <Search size={14} className="me-2" /> Nilai Ujian
                    </Link>
                  </div>
                )}
              </div>
              <Link to="/ujian/tambah" className="btn btn-primary btn-sm d-inline-flex align-items-center text-white text-decoration-none">
                <Plus size={16} className="me-1" /> Tambah Data Ujian
              </Link>
            </div>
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
                    <th>No Ujian</th>
                    <th>NIS</th>
                    <th>Jurusan</th>
                    <th>Nilai Terendah</th>
                    <th>Nilai Tertinggi</th>
                    <th>Nilai Rata-rata</th>
                    <th>Hasil Ujian</th>
                  </tr>
                </thead>
                <tbody className="text-center">
                  {ujianList.map((ujian, index) => (
                    <tr key={index}>
                      <td>{ujian.noUjian}</td>
                      <td>{ujian.nis}</td>
                      <td>{ujian.jurusan}</td>
                      <td>{ujian.terendah}</td>
                      <td>{ujian.tertinggi}</td>
                      <td>{ujian.rata}</td>
                      <td>
                        <span className={`badge ${ujian.hasil === 'LULUS' ? 'bg-success' : 'bg-danger'} px-3 py-2 rounded-1`}>
                          {ujian.hasil}
                        </span>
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

export default Ujian;
