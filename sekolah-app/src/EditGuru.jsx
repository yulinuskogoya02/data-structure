import { useState, useEffect } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { Edit, X, Save } from 'lucide-react';
import Layout from './Layout';

function EditGuru() {
  const navigate = useNavigate();
  const { nip } = useParams();
  
  const [formData, setFormData] = useState({
    nip: '',
    nama: '',
    telpon: '',
    agama: '',
    alamat: ''
  });
  const [photoPreview, setPhotoPreview] = useState('https://ui-avatars.com/api/?name=Photo&background=e9ecef&color=a3a8ad');

  useEffect(() => {
    const savedGuru = localStorage.getItem('dataGuru');
    if (savedGuru) {
      const guruList = JSON.parse(savedGuru);
      const guruToEdit = guruList.find(g => g.nip === nip);
      if (guruToEdit) {
        setFormData({
          nip: guruToEdit.nip,
          nama: guruToEdit.nama,
          telpon: guruToEdit.telpon,
          agama: guruToEdit.agama,
          alamat: guruToEdit.alamat
        });
        setPhotoPreview(guruToEdit.foto);
      } else {
        navigate('/guru');
      }
    }
  }, [nip, navigate]);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handlePhotoChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setPhotoPreview(URL.createObjectURL(file));
    }
  };

  const handleReset = () => {
    navigate('/guru');
  };

  const handleSave = () => {
    const savedGuru = localStorage.getItem('dataGuru');
    if (savedGuru) {
      let guruList = JSON.parse(savedGuru);
      
      guruList = guruList.map(guru => {
        if (guru.nip === nip) {
          return {
            foto: photoPreview,
            nip: formData.nip, // allowed to update NIP? Usually yes in these apps.
            nama: formData.nama,
            telpon: formData.telpon,
            agama: formData.agama,
            alamat: formData.alamat
          };
        }
        return guru;
      });
      
      localStorage.setItem('dataGuru', JSON.stringify(guruList));
      navigate('/guru');
    }
  };

  return (
    <Layout>
      <div className="p-4">
        <h2 className="mb-1">Edit Guru</h2>
        <p className="text-muted mb-4">
          <Link to="/dashboard" className="text-decoration-none">Home</Link> /{' '}
          <Link to="/guru" className="text-decoration-none">Guru</Link> / Edit Guru
        </p>

        <div className="card shadow-sm border-0">
          <div className="card-header bg-white py-3 d-flex justify-content-between align-items-center">
            <h6 className="m-0 font-weight-bold text-dark d-flex align-items-center">
              <Edit size={18} className="me-2 text-warning" /> Edit Guru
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
                  <label className="col-sm-3 col-form-label">NIP</label>
                  <div className="col-sm-1 text-center d-none d-sm-block">:</div>
                  <div className="col-sm-8">
                    <input 
                      type="text" 
                      className="form-control" 
                      name="nip"
                      value={formData.nip}
                      onChange={handleInputChange}
                    />
                  </div>
                </div>
                
                <div className="row mb-3 align-items-center">
                  <label className="col-sm-3 col-form-label">Nama</label>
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
                  <label className="col-sm-3 col-form-label">Telpon</label>
                  <div className="col-sm-1 text-center d-none d-sm-block">:</div>
                  <div className="col-sm-8">
                    <input 
                      type="text" 
                      className="form-control" 
                      name="telpon"
                      value={formData.telpon}
                      onChange={handleInputChange}
                    />
                  </div>
                </div>

                <div className="row mb-3 align-items-center">
                  <label className="col-sm-3 col-form-label">Agama</label>
                  <div className="col-sm-1 text-center d-none d-sm-block">:</div>
                  <div className="col-sm-8">
                    <select 
                      className="form-select" 
                      name="agama"
                      value={formData.agama}
                      onChange={handleInputChange}
                    >
                      <option value="">--Pilih Agama--</option>
                      <option value="Islam">Islam</option>
                      <option value="Kristen">Kristen</option>
                      <option value="Katolik">Katolik</option>
                      <option value="Hindu">Hindu</option>
                      <option value="Buddha">Buddha</option>
                      <option value="Konghucu">Konghucu</option>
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

export default EditGuru;
