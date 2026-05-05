import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Plus, Edit, Trash2, Save, X } from 'lucide-react';
import Layout from './Layout';

function Mapel() {
  const [mapelList, setMapelList] = useState([]);
  const [guruList, setGuruList] = useState([]);
  const [isEditing, setIsEditing] = useState(false);
  const [editId, setEditId] = useState(null);
  
  const [formData, setFormData] = useState({
    pelajaran: '',
    jurusan: '',
    guru: ''
  });

  useEffect(() => {
    // Load Mapel
    const savedMapel = localStorage.getItem('dataMapel');
    if (savedMapel) {
      setMapelList(JSON.parse(savedMapel));
    } else {
      const initialMapel = [
        { id: 1, pelajaran: 'Matematika', jurusan: 'Semua Jurusan', guru: 'Eko Yulianto SPd' },
        { id: 2, pelajaran: 'Bahasa Indonesia', jurusan: 'Semua Jurusan', guru: 'Evi Davitri SPd' },
        { id: 3, pelajaran: 'Bahasa Inggris', jurusan: 'Semua Jurusan', guru: 'Evi Davitri SPd' },
        { id: 4, pelajaran: 'Kimia Analis', jurusan: 'Kimia Analis', guru: 'Eko Yulianto SPd' },
        { id: 5, pelajaran: 'Kimia Organik', jurusan: 'Kimia Analis', guru: 'Wayan Arka Drs' },
        { id: 6, pelajaran: 'Kimia AnOrganik', jurusan: 'Kimia Analis', guru: 'Eko Yulianto SPd' },
      ];
      localStorage.setItem('dataMapel', JSON.stringify(initialMapel));
      setMapelList(initialMapel);
    }

    // Load Guru for Dropdown
    const savedGuru = localStorage.getItem('dataGuru');
    if (savedGuru) {
      setGuruList(JSON.parse(savedGuru));
    } else {
      setGuruList([
        { nama: 'Eko Yulianto SPd' },
        { nama: 'Evi Davitri SPd' },
        { nama: 'Wayan Arka Drs' },
        { nama: 'Siswanto Kartiko SKom' }
      ]);
    }
  }, []);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleReset = () => {
    setFormData({
      pelajaran: '',
      jurusan: '',
      guru: ''
    });
    setIsEditing(false);
    setEditId(null);
  };

  const handleSave = (e) => {
    e.preventDefault();
    if (!formData.pelajaran || !formData.jurusan || !formData.guru) {
      alert('Mohon lengkapi semua data!');
      return;
    }

    let updatedList = [...mapelList];

    if (isEditing) {
      updatedList = updatedList.map(mapel => {
        if (mapel.id === editId) {
          return {
            ...mapel,
            pelajaran: formData.pelajaran,
            jurusan: formData.jurusan,
            guru: formData.guru
          };
        }
        return mapel;
      });
    } else {
      const newId = updatedList.length > 0 ? Math.max(...updatedList.map(m => m.id)) + 1 : 1;
      updatedList.push({
        id: newId,
        pelajaran: formData.pelajaran,
        jurusan: formData.jurusan,
        guru: formData.guru
      });
    }

    setMapelList(updatedList);
    localStorage.setItem('dataMapel', JSON.stringify(updatedList));
    handleReset();
  };

  const handleEdit = (mapel) => {
    setFormData({
      pelajaran: mapel.pelajaran,
      jurusan: mapel.jurusan,
      guru: mapel.guru
    });
    setIsEditing(true);
    setEditId(mapel.id);
  };

  const handleDelete = (id) => {
    const updatedList = mapelList.filter(mapel => mapel.id !== id);
    setMapelList(updatedList);
    localStorage.setItem('dataMapel', JSON.stringify(updatedList));
  };

  return (
    <Layout>
      <div className="p-4">
        <h2 className="mb-1">Mata Pelajaran</h2>
        <p className="text-muted mb-4 text-primary">
          <Link to="/dashboard" className="text-decoration-none">Home</Link> / Mata Pelajaran
        </p>

        <div className="row">
          {/* Form Tambah/Edit */}
          <div className="col-md-4 mb-4">
            <div className="card shadow-sm border-0">
              <div className="card-header bg-white py-3">
                <h6 className="m-0 font-weight-bold text-dark d-flex align-items-center">
                  <Plus size={18} className="me-2" /> 
                  {isEditing ? 'Edit Pelajaran' : 'Tambah Pelajaran'}
                </h6>
              </div>
              <div className="card-body">
                <form onSubmit={handleSave}>
                  <div className="mb-3">
                    <label className="form-label">Pelajaran</label>
                    <input 
                      type="text" 
                      className="form-control" 
                      name="pelajaran"
                      placeholder="nama pelajaran"
                      value={formData.pelajaran}
                      onChange={handleInputChange}
                    />
                  </div>
                  <div className="mb-3">
                    <label className="form-label">Jurusan</label>
                    <select 
                      className="form-select"
                      name="jurusan"
                      value={formData.jurusan}
                      onChange={handleInputChange}
                    >
                      <option value="">-- Pilih Jurusan --</option>
                      <option value="Semua Jurusan">Semua Jurusan</option>
                      <option value="Kimia Industri">Kimia Industri</option>
                      <option value="Kimia Analis">Kimia Analis</option>
                      <option value="Teknik Komputer">Teknik Komputer</option>
                    </select>
                  </div>
                  <div className="mb-4">
                    <label className="form-label">Guru</label>
                    <select 
                      className="form-select"
                      name="guru"
                      value={formData.guru}
                      onChange={handleInputChange}
                    >
                      <option value="">-- Pilih Guru --</option>
                      {guruList.map((g, index) => (
                        <option key={index} value={g.nama}>{g.nama}</option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <button type="submit" className="btn btn-primary me-2 d-inline-flex align-items-center">
                      <Save size={16} className="me-1" /> {isEditing ? 'Update' : 'Simpan'}
                    </button>
                    <button type="button" onClick={handleReset} className="btn btn-danger d-inline-flex align-items-center">
                      <X size={16} className="me-1" /> Reset
                    </button>
                  </div>
                </form>
              </div>
            </div>
          </div>

          {/* Table Data */}
          <div className="col-md-8">
            <div className="card shadow-sm border-0">
              <div className="card-header bg-white py-3">
                <h6 className="m-0 font-weight-bold text-dark d-flex align-items-center">
                  <span className="me-2">☰</span> Data Pelajaran
                </h6>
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
                        <th>Mata Pelajaran</th>
                        <th>Jurusan</th>
                        <th>Guru</th>
                        <th>Operasi</th>
                      </tr>
                    </thead>
                    <tbody className="text-center">
                      {mapelList.map((mapel, index) => (
                        <tr key={mapel.id}>
                          <td>{index + 1}</td>
                          <td className="text-start">{mapel.pelajaran}</td>
                          <td>{mapel.jurusan}</td>
                          <td className="text-start">{mapel.guru}</td>
                          <td>
                            <button 
                              className="btn btn-warning btn-sm me-1 text-white"
                              onClick={() => handleEdit(mapel)}
                            >
                              <Edit size={14} />
                            </button>
                            <button 
                              className="btn btn-danger btn-sm"
                              onClick={() => handleDelete(mapel.id)}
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
        </div>
      </div>
    </Layout>
  );
}

export default Mapel;
