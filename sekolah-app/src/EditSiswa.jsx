import { useState, useEffect } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { Edit, X, Save } from 'lucide-react';
import Layout from './Layout';

function EditSiswa() {
  const navigate = useNavigate();
  const { no } = useParams();
  
  const [formData, setFormData] = useState({
    nis: '',
    nama: '',
    kelas: '',
    jurusan: '',
    alamat: ''
  });
  const [photoPreview, setPhotoPreview] = useState('https://ui-avatars.com/api/?name=Photo&background=e9ecef&color=a3a8ad');

  useEffect(() => {
    const savedSiswa = localStorage.getItem('dataSiswa');
    if (savedSiswa) {
      const siswaList = JSON.parse(savedSiswa);
      const siswaToEdit = siswaList.find(s => s.no.toString() === no);
      if (siswaToEdit) {
        setFormData({
          nis: siswaToEdit.nis,
          nama: siswaToEdit.nama,
          kelas: siswaToEdit.kelas,
          jurusan: siswaToEdit.jurusan,
          alamat: siswaToEdit.alamat
        });
        setPhotoPreview(siswaToEdit.foto);
      } else {
        navigate('/siswa');
      }
    }
  }, [no, navigate]);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handlePhotoChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setPhotoPreview(reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleReset = () => {
    navigate('/siswa');
  };

  const handleSave = () => {
    // Validasi input
    if (!formData.nis || !formData.nama || !formData.kelas || !formData.jurusan || !formData.alamat) {
      alert("Mohon lengkapi semua data siswa!");
      return;
    }

    const savedSiswa = localStorage.getItem('dataSiswa');
    if (savedSiswa) {
      let siswaList = JSON.parse(savedSiswa);
      
      siswaList = siswaList.map(siswa => {
        if (siswa.no.toString() === no) {
          return {
            ...siswa,
            foto: photoPreview,
            nis: formData.nis,
            nama: formData.nama,
            kelas: formData.kelas,
            jurusan: formData.jurusan,
            alamat: formData.alamat
          };
        }
        return siswa;
      });
      
      localStorage.setItem('dataSiswa', JSON.stringify(siswaList));
      navigate('/siswa');
    }
  };

  return (
    <Layout>
      <div className="p-4">
        <h2 className="mb-1">Edit Siswa</h2>
        <p className="text-muted mb-4">
          <Link to="/dashboard" className="text-decoration-none">Home</Link> /{' '}
          <Link to="/siswa" className="text-decoration-none">Siswa</Link> / Edit Siswa
        </p>

        <div className="card shadow-sm border-0">
          <div className="card-header bg-white py-3 d-flex justify-content-between align-items-center">
            <h6 className="m-0 font-weight-bold text-dark d-flex align-items-center">
              <Edit size={18} className="me-2 text-warning" /> Edit Data Siswa
            </h6>
            <div>
              <button onClick={handleReset} className="btn btn-danger btn-sm me-2 d-inline-flex align-items-center">
                <X size={16} className="me-1" /> Batal
              </button>
              <button onClick={handleSave} className="btn btn-primary btn-sm d-inline-flex align-items-center">
                <Save size={16} className="me-1" /> Update
              </button>
            </div>
          </div>
          
          <div className="card-body py-4">
            <div className="row">
              <div className="col-md-8">
                <div className="row mb-3 align-items-center">
                  <label className="col-sm-3 col-form-label">NIS</label>
                  <div className="col-sm-1 text-center d-none d-sm-block">:</div>
                  <div className="col-sm-8">
                    <input 
                      type="text" 
                      className="form-control" 
                      name="nis"
                      value={formData.nis}
                      onChange={handleInputChange}
                    />
                  </div>
                </div>
                
                <div className="row mb-3 align-items-center">
                  <label className="col-sm-3 col-form-label">Nama Lengkap</label>
                  <div className="col-sm-1 text-center d-none d-sm-block">:</div>
                  <div className="col-sm-8">
                    <input 
                      type="text" 
                      className="form-control" 
                      name="nama"
                      value={formData.nama}
                      onChange={handleInputChange}
                    />
                  </div>
                </div>

                <div className="row mb-3 align-items-center">
                  <label className="col-sm-3 col-form-label">Kelas</label>
                  <div className="col-sm-1 text-center d-none d-sm-block">:</div>
                  <div className="col-sm-8">
                    <input 
                      type="text" 
                      className="form-control" 
                      name="kelas"
                      value={formData.kelas}
                      onChange={handleInputChange}
                    />
                  </div>
                </div>

                <div className="row mb-3 align-items-center">
                  <label className="col-sm-3 col-form-label">Jurusan</label>
                  <div className="col-sm-1 text-center d-none d-sm-block">:</div>
                  <div className="col-sm-8">
                    <select 
                      className="form-select" 
                      name="jurusan"
                      value={formData.jurusan}
                      onChange={handleInputChange}
                    >
                      <option value="">--Pilih Jurusan--</option>
                      <option value="Kimia Industri">Kimia Industri</option>
                      <option value="Kimia Analis">Kimia Analis</option>
                      <option value="Teknik Komputer">Teknik Komputer</option>
                    </select>
                  </div>
                </div>

                <div className="row mb-3">
                  <label className="col-sm-3 col-form-label">Alamat</label>
                  <div className="col-sm-1 text-center d-none d-sm-block mt-2">:</div>
                  <div className="col-sm-8">
                    <textarea 
                      className="form-control" 
                      rows="4" 
                      name="alamat"
                      value={formData.alamat}
                      onChange={handleInputChange}
                    ></textarea>
                  </div>
                </div>
              </div>

              <div className="col-md-4 d-flex flex-column align-items-center justify-content-start pt-3">
                <div className="mb-4 text-center">
                  <img 
                    src={photoPreview} 
                    alt="Preview" 
                    className="rounded-circle"
                    style={{ width: '150px', height: '150px', objectFit: 'cover', backgroundColor: '#e9ecef' }}
                  />
                </div>
                <div className="w-100 px-4 text-center">
                  <input 
                    type="file" 
                    className="form-control mb-2" 
                    accept=".png, .jpg, .jpeg"
                    onChange={handlePhotoChange}
                  />
                  <small className="text-muted d-block">
                    Pilih foto PNG, JPG atau JPEG dengan<br/>
                    Ukuran maximal 1 MB<br/>
                    width = height
                  </small>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
}

export default EditSiswa;
