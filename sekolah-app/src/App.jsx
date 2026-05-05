import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import Login from './Login';
import Dashboard from './Dashboard';
import Siswa from './Siswa';
import TambahSiswa from './TambahSiswa';
import EditSiswa from './EditSiswa';
import Guru from './Guru';
import TambahGuru from './TambahGuru';
import EditGuru from './EditGuru';
import Mapel from './Mapel';
import Ujian from './Ujian';
import TambahUjian from './TambahUjian';
import CetakHasilUjian from './CetakHasilUjian';
import CetakNilaiUjian from './CetakNilaiUjian';
import User from './User';
import GantiPassword from './GantiPassword';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Navigate to="/login" />} />
        <Route path="/login" element={<Login />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/user" element={<User />} />
        <Route path="/ganti-password" element={<GantiPassword />} />
        <Route path="/siswa" element={<Siswa />} />
        <Route path="/siswa/tambah" element={<TambahSiswa />} />
        <Route path="/siswa/edit/:no" element={<EditSiswa />} />
        <Route path="/guru" element={<Guru />} />
        <Route path="/guru/tambah" element={<TambahGuru />} />
        <Route path="/guru/edit/:nip" element={<EditGuru />} />
        <Route path="/mapel" element={<Mapel />} />
        <Route path="/ujian" element={<Ujian />} />
        <Route path="/ujian/tambah" element={<TambahUjian />} />
        <Route path="/ujian/cetak-hasil" element={<CetakHasilUjian />} />
        <Route path="/ujian/cetak-nilai" element={<CetakNilaiUjian />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
