import { Bar } from 'react-chartjs-2';
import { Chart as ChartJS, CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend } from 'chart.js';
import { ChevronRight } from 'lucide-react';
import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import Layout from './Layout';

ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend);

function Dashboard() {
  const [stats, setStats] = useState({
    siswa: 0,
    guru: 0,
    lulus: 0,
    gagal: 0
  });

  const [chartData, setChartData] = useState({
    labels: [],
    datasets: [
      {
        label: 'Nilai Rata-rata',
        data: [],
        backgroundColor: '#0d6efd',
      },
    ],
  });

  useEffect(() => {
    // Load Data
    const savedSiswa = localStorage.getItem('dataSiswa');
    const savedGuru = localStorage.getItem('dataGuru');
    const savedUjian = localStorage.getItem('dataUjian');

    const siswaList = savedSiswa ? JSON.parse(savedSiswa) : [];
    const guruList = savedGuru ? JSON.parse(savedGuru) : [];
    const ujianList = savedUjian ? JSON.parse(savedUjian) : [];

    const lulusCount = ujianList.filter(u => u.hasil === 'LULUS').length;
    const gagalCount = ujianList.filter(u => u.hasil === 'GAGAL').length;

    setStats({
      siswa: siswaList.length,
      guru: guruList.length,
      lulus: lulusCount,
      gagal: gagalCount
    });

    // Prepare Chart Data based on Ujian
    if (ujianList.length > 0) {
      setChartData({
        labels: ujianList.map(u => u.nis),
        datasets: [
          {
            label: 'Nilai Rata-rata',
            data: ujianList.map(u => parseFloat(u.rata) || 0),
            backgroundColor: '#0d6efd',
          },
        ],
      });
    }
  }, []);

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        display: false,
      },
      tooltip: {
        callbacks: {
          label: function(context) {
            return `Nilai Rata-rata: ${context.parsed.y}`;
          }
        }
      }
    },
    scales: {
      y: {
        beginAtZero: true,
        max: 100,
      },
    },
  };

  return (
    <Layout>
      <div className="p-4" style={{ backgroundColor: '#f4f6f9', minHeight: '100vh' }}>
        <h2 className="mb-1">Dashboard</h2>
        <p className="text-muted mb-4">Home</p>

        {/* Stat Cards */}
        <div className="row g-3 mb-4">
          <div className="col-12 col-md-6 col-lg-3">
            <div className="card text-white bg-primary h-100 border-0 shadow-sm" style={{ backgroundColor: '#0d6efd' }}>
              <div className="card-body">
                <h6 className="card-title text-white-50">Jumlah Siswa</h6>
                <h3 className="mb-0">{stats.siswa} Orang</h3>
              </div>
              <Link to="/siswa" className="text-decoration-none">
                <div className="card-footer bg-transparent border-top border-white border-opacity-25 d-flex justify-content-between align-items-center">
                  <small className="text-white-50">View Details</small>
                  <ChevronRight size={16} className="text-white-50" />
                </div>
              </Link>
            </div>
          </div>
          
          <div className="col-12 col-md-6 col-lg-3">
            <div className="card text-dark h-100 border-0 shadow-sm" style={{ backgroundColor: '#ffc107' }}>
              <div className="card-body">
                <h6 className="card-title text-black-50">Jumlah Guru</h6>
                <h3 className="mb-0">{stats.guru} Orang</h3>
              </div>
              <Link to="/guru" className="text-decoration-none">
                <div className="card-footer bg-transparent border-top border-dark border-opacity-25 d-flex justify-content-between align-items-center">
                  <small className="text-black-50">View Details</small>
                  <ChevronRight size={16} className="text-black-50" />
                </div>
              </Link>
            </div>
          </div>
          
          <div className="col-12 col-md-6 col-lg-3">
            <div className="card text-white h-100 border-0 shadow-sm" style={{ backgroundColor: '#198754' }}>
              <div className="card-body">
                <h6 className="card-title text-white-50">Jumlah Siswa Lulus Ujian</h6>
                <h3 className="mb-0">{stats.lulus} Orang</h3>
              </div>
              <Link to="/ujian" className="text-decoration-none">
                <div className="card-footer bg-transparent border-top border-white border-opacity-25 d-flex justify-content-between align-items-center">
                  <small className="text-white-50">View Details</small>
                  <ChevronRight size={16} className="text-white-50" />
                </div>
              </Link>
            </div>
          </div>
          
          <div className="col-12 col-md-6 col-lg-3">
            <div className="card text-white h-100 border-0 shadow-sm" style={{ backgroundColor: '#dc3545' }}>
              <div className="card-body">
                <h6 className="card-title text-white-50">Jumlah Siswa Gagal Ujian</h6>
                <h3 className="mb-0">{stats.gagal} Orang</h3>
              </div>
              <Link to="/ujian" className="text-decoration-none">
                <div className="card-footer bg-transparent border-top border-white border-opacity-25 d-flex justify-content-between align-items-center">
                  <small className="text-white-50">View Details</small>
                  <ChevronRight size={16} className="text-white-50" />
                </div>
              </Link>
            </div>
          </div>
        </div>

        {/* Chart */}
        <div className="card shadow-sm border-0">
          <div className="card-header bg-white py-3">
            <h6 className="m-0 font-weight-bold text-dark d-flex align-items-center">
              <span className="me-2">📊</span> Grafik Batang Rangking Siswa
            </h6>
          </div>
          <div className="card-body" style={{height: '350px'}}>
            {chartData.labels.length > 0 ? (
              <Bar data={chartData} options={chartOptions} />
            ) : (
              <div className="h-100 d-flex align-items-center justify-content-center text-muted">
                Belum ada data ujian siswa
              </div>
            )}
          </div>
        </div>
      </div>
    </Layout>
  );
}

export default Dashboard;
