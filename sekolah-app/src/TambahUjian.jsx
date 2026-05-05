import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { PlusSquare, X, Save, RefreshCw, Calendar, User, Navigation, List } from 'lucide-react';
import Layout from './Layout';

function TambahUjian() {
  const navigate = useNavigate();
  
  const [siswaList, setSiswaList] = useState([]);
  const [semuaMapel, setSemuaMapel] = useState([]);
  
  const [formData, setFormData] = useState({
    noUjian: 'UTS-008', // mock auto generated
    tanggal: new Date().toISOString().split('T')[0],
    nis: '',
    jurusan: ''
  });

  const [filteredMapel, setFilteredMapel] = useState([]);
  const [nilaiData, setNilaiData] = useState({});
  const [stats, setStats] = useState({ sum: 0, min: 0, max: 0, avg: 0 });

  useEffect(() => {
    const savedSiswa = localStorage.getItem('dataSiswa');
    if (savedSiswa) setSiswaList(JSON.parse(savedSiswa));

    const savedMapel = localStorage.getItem('dataMapel');
    if (savedMapel) setSemuaMapel(JSON.parse(savedMapel));
  }, []);

  // Update filtered mapel when jurusan changes
  useEffect(() => {
    if (formData.jurusan) {
      const filtered = semuaMapel.filter(
        m => m.jurusan === 'Semua Jurusan' || m.jurusan === formData.jurusan
      );
      setFilteredMapel(filtered);
      
      // Initialize nilai to 0
      const initialNilai = {};
      filtered.forEach(m => {
        initialNilai[m.id] = 0;
      });
      setNilaiData(initialNilai);
    } else {
      setFilteredMapel([]);
      setNilaiData({});
    }
  }, [formData.jurusan, semuaMapel]);

  // Calculate stats when nilai changes
  useEffect(() => {
    const values = Object.values(nilaiData).map(v => parseFloat(v) || 0);
    if (values.length > 0) {
      const sum = values.reduce((a, b) => a + b, 0);
      const min = Math.min(...values);
      const max = Math.max(...values);
      const avg = Math.round(sum / values.length);
      setStats({ sum, min, max, avg });
    } else {
      setStats({ sum: 0, min: 0, max: 0, avg: 0 });
    }
  }, [nilaiData]);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    
    if (name === 'nis') {
      const selectedSiswa = siswaList.find(s => s.nis === value);
      setFormData({
        ...formData,
        nis: value,
        jurusan: selectedSiswa ? selectedSiswa.jurusan : ''
      });
    } else {
      setFormData({ ...formData, [name]: value });
    }
  };

  const handleNilaiChange = (id, value) => {
    setNilaiData({
      ...nilaiData,
      [id]: value
    });
  };

  const handleReset = () => {
    setFormData({
      noUjian: 'UTS-008',
      tanggal: new Date().toISOString().split('T')[0],
      nis: '',
      jurusan: ''
    });
  };

  const handleSave = () => {
    if (!formData.nis) {
      alert("Pilih NIS Siswa terlebih dahulu!");
      return;
    }

    const savedUjian = localStorage.getItem('dataUjian');
    let ujianList = [];
    if (savedUjian) ujianList = JSON.parse(savedUjian);
    
    const hasil = stats.avg >= 60 ? 'LULUS' : 'GAGAL';

    const newUjian = {
      noUjian: formData.noUjian,
      nis: formData.nis,
      jurusan: formData.jurusan,
      terendah: stats.min,
      tertinggi: stats.max,
      rata: stats.avg,
      hasil: hasil
    };
    
    ujianList.push(newUjian);
    localStorage.setItem('dataUjian', JSON.stringify(ujianList));
    navigate('/ujian');
  };

  return (
    <Layout>
      <div className="p-4" style={{ backgroundColor: '#f4f6f9', minHeight: '100vh' }}>
        <h2 className="mb-1">Tambah Siswa</h2> {/* In image it says Tambah Siswa at top sometimes or Data Peserta Ujian */}
        <p className="text-muted mb-4">
          <Link to="/dashboard" className="text-decoration-none">Home</Link> /{' '}
          <Link to="/ujian" className="text-decoration-none">Ujian</Link> / Tambah Siswa
        </p>

        <div className="row">
          {/* Kolom Kiri: Data Peserta Ujian & Stats */}
          <div className="col-md-4">
            {/* Card Data Peserta Ujian */}
            <div className="card shadow-sm border-0 mb-4">
              <div className="card-header bg-white py-3">
                <h6 className="m-0 font-weight-bold text-dark d-flex align-items-center">
                  <PlusSquare size={18} className="me-2" /> Data Peserta Ujian
                </h6>
              </div>
              <div className="card-body">
                <div className="input-group mb-3">
                  <span className="input-group-text bg-light"><RefreshCw size={16} /></span>
                  <input type="text" className="form-control" name="noUjian" value={formData.noUjian} onChange={handleInputChange} />
                </div>
                
                <div className="input-group mb-3">
                  <span className="input-group-text bg-light"><Calendar size={16} /></span>
                  <input type="date" className="form-control" name="tanggal" value={formData.tanggal} onChange={handleInputChange} />
                </div>

                <div className="input-group mb-3">
                  <span className="input-group-text bg-light"><User size={16} /></span>
                  <select className="form-select" name="nis" value={formData.nis} onChange={handleInputChange}>
                    <option value="">-- Pilih Siswa --</option>
                    {siswaList.map((siswa, idx) => (
                      <option key={idx} value={siswa.nis}>{siswa.nis} - {siswa.nama}</option>
                    ))}
                  </select>
                </div>

                <div className="input-group">
                  <span className="input-group-text bg-light"><Navigation size={16} /></span>
                  <select className="form-select" name="jurusan" value={formData.jurusan} onChange={handleInputChange}>
                    <option value="">-- Pilih Jurusan --</option>
                    <option value="Kimia Industri">Kimia Industri</option>
                    <option value="Kimia Analis">Kimia Analis</option>
                    <option value="Semua Jurusan">Semua Jurusan</option>
                  </select>
                </div>
              </div>
            </div>

            {/* Card Statistik Nilai */}
            <div className="card shadow-sm border-0">
              <div className="card-body p-3">
                <div className="input-group mb-2">
                  <span className="input-group-text bg-white fw-bold text-dark border-end-0" style={{ width: '65px' }}>Sum</span>
                  <input type="text" className="form-control bg-white text-dark ps-2 border-start-0" 
                    value={Object.keys(nilaiData).length === 0 ? 'Total Nilai' : stats.sum} 
                    style={{ borderLeft: '1px solid #dee2e6' }} readOnly 
                  />
                </div>
                <div className="input-group mb-2">
                  <span className="input-group-text bg-white fw-bold text-dark border-end-0" style={{ width: '65px' }}>Min</span>
                  <input type="text" className="form-control bg-white text-dark ps-2 border-start-0" 
                    value={Object.keys(nilaiData).length === 0 ? 'Nilai Terendah' : stats.min} 
                    style={{ borderLeft: '1px solid #dee2e6' }} readOnly 
                  />
                </div>
                <div className="input-group mb-2">
                  <span className="input-group-text bg-white fw-bold text-dark border-end-0" style={{ width: '65px' }}>Max</span>
                  <input type="text" className="form-control bg-white text-dark ps-2 border-start-0" 
                    value={Object.keys(nilaiData).length === 0 ? 'Nilai Tertinggi' : stats.max} 
                    style={{ borderLeft: '1px solid #dee2e6' }} readOnly 
                  />
                </div>
                <div className="input-group">
                  <span className="input-group-text bg-white fw-bold text-dark border-end-0" style={{ width: '65px' }}>Avg</span>
                  <input type="text" className="form-control bg-white text-dark ps-2 border-start-0" 
                    value={Object.keys(nilaiData).length === 0 ? 'Nilai Rata-rata' : stats.avg} 
                    style={{ borderLeft: '1px solid #dee2e6' }} readOnly 
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Kolom Kanan: Input Nilai Ujian */}
          <div className="col-md-8">
            <div className="card shadow-sm border-0">
              <div className="card-header bg-white py-3 d-flex justify-content-between align-items-center">
                <h6 className="m-0 font-weight-bold text-dark d-flex align-items-center">
                  <List size={18} className="me-2" /> Input Nilai Ujian
                </h6>
                <div>
                  <button onClick={handleReset} className="btn btn-danger btn-sm me-2 d-inline-flex align-items-center">
                    <X size={16} className="me-1" /> Reset
                  </button>
                  <button onClick={handleSave} className="btn btn-primary btn-sm d-inline-flex align-items-center">
                    <Save size={16} className="me-1" /> Simpan
                  </button>
                </div>
              </div>
              
              <div className="card-body p-0">
                <div className="table-responsive">
                  <table className="table table-bordered table-hover align-middle mb-0">
                    <thead className="table-light text-center">
                      <tr>
                        <th style={{ width: '50px' }}>No</th>
                        <th>Mata Pelajaran</th>
                        <th>Jurusan</th>
                        <th style={{ width: '150px' }}>Nilai</th>
                      </tr>
                    </thead>
                    <tbody>
                      {filteredMapel.length === 0 ? (
                        <tr>
                          <td colSpan="4" className="text-center py-4 text-muted">
                            Pilih siswa/jurusan terlebih dahulu untuk melihat daftar mata pelajaran
                          </td>
                        </tr>
                      ) : (
                        filteredMapel.map((mapel, index) => (
                          <tr key={mapel.id}>
                            <td className="text-center">{index + 1}</td>
                            <td>{mapel.pelajaran}</td>
                            <td>{mapel.jurusan}</td>
                            <td className="p-2">
                              <input 
                                type="number" 
                                className="form-control text-center" 
                                value={nilaiData[mapel.id] || ''}
                                onChange={(e) => handleNilaiChange(mapel.id, e.target.value)}
                              />
                            </td>
                          </tr>
                        ))
                      )}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          </div>
        </div>

      </div>
    </Layout>
  );
}

export default TambahUjian;
