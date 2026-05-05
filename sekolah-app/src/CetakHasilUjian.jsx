import { useState, useEffect } from 'react';

function CetakHasilUjian() {
  const [ujianList, setUjianList] = useState([]);

  useEffect(() => {
    const savedUjian = localStorage.getItem('dataUjian');
    if (savedUjian) {
      setUjianList(JSON.parse(savedUjian));
    }
    // Otomatis buka dialog print saat halaman dimuat
    setTimeout(() => {
      window.print();
    }, 500);
  }, []);

  return (
    <div className="p-5 bg-white" style={{ minHeight: '100vh' }}>
      <div className="text-center mb-4 border-bottom pb-3">
        <h2>SMA Negeri 1 Ilaga</h2>
        <h4>Laporan Hasil Ujian Semua Siswa</h4>
      </div>
      
      <table className="table table-bordered text-center">
        <thead className="table-light">
          <tr>
            <th>No</th>
            <th>No Ujian</th>
            <th>NIS</th>
            <th>Jurusan</th>
            <th>Nilai Rata-rata</th>
            <th>Hasil Ujian</th>
          </tr>
        </thead>
        <tbody>
          {ujianList.map((ujian, index) => (
            <tr key={index}>
              <td>{index + 1}</td>
              <td>{ujian.noUjian}</td>
              <td>{ujian.nis}</td>
              <td>{ujian.jurusan}</td>
              <td>{ujian.rata}</td>
              <td className="fw-bold">
                {ujian.hasil === 'LULUS' ? (
                  <span className="text-success">{ujian.hasil}</span>
                ) : (
                  <span className="text-danger">{ujian.hasil}</span>
                )}
              </td>
            </tr>
          ))}
          {ujianList.length === 0 && (
            <tr>
              <td colSpan="6" className="text-center py-4">Data ujian tidak tersedia</td>
            </tr>
          )}
        </tbody>
      </table>
      
      <div className="mt-5 text-end">
        <p>Mengetahui,</p>
        <br /><br /><br />
        <p><strong>Kepala Sekolah</strong></p>
      </div>
    </div>
  );
}

export default CetakHasilUjian;
