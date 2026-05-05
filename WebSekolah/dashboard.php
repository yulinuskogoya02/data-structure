<?php
require 'config.php';
if (!isset($_SESSION['login'])) {
    header("Location: index.php");
    exit;
}

// Get data for dashboard
$query_siswa = mysqli_query($conn, "SELECT COUNT(*) as total FROM siswa");
$total_siswa = mysqli_fetch_assoc($query_siswa)['total'] ?? 0;

$query_guru = mysqli_query($conn, "SELECT COUNT(*) as total FROM guru");
$total_guru = mysqli_fetch_assoc($query_guru)['total'] ?? 0;

$query_lulus = mysqli_query($conn, "SELECT COUNT(*) as total FROM hasil_ujian WHERE status = 'Lulus'");
$total_lulus = mysqli_fetch_assoc($query_lulus)['total'] ?? 0;

$query_gagal = mysqli_query($conn, "SELECT COUNT(*) as total FROM hasil_ujian WHERE status = 'Gagal'");
$total_gagal = mysqli_fetch_assoc($query_gagal)['total'] ?? 0;

// Get chart data
$query_chart = mysqli_query($conn, "SELECT nis, nilai FROM hasil_ujian ORDER BY nis ASC");
$labels = [];
$data = [];
while($row = mysqli_fetch_assoc($query_chart)) {
    $labels[] = $row['nis'];
    $data[] = $row['nilai'];
}
?>
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Dashboard - SMK Pelita</title>
    <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.0/dist/css/bootstrap.min.css" rel="stylesheet">
    <!-- FontAwesome -->
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css">
    <script src="https://cdn.jsdelivr.net/npm/chart.js"></script>
    <style>
        body {
            font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
            background-color: #f4f6f9;
            overflow-x: hidden;
        }
        /* Navbar */
        .navbar-top {
            background-color: #212529;
            color: #fff;
            padding: 10px 20px;
        }
        .navbar-brand {
            color: #fff !important;
            font-weight: 500;
        }
        
        /* Sidebar */
        .sidebar {
            height: calc(100vh - 56px);
            background-color: #f8f9fa;
            border-right: 1px solid #dee2e6;
            padding-top: 15px;
            position: fixed;
            width: 250px;
            overflow-y: auto;
        }
        .sidebar .nav-category {
            font-size: 12px;
            font-weight: bold;
            color: #6c757d;
            margin-top: 15px;
            margin-bottom: 5px;
            padding: 0 20px;
            text-transform: uppercase;
        }
        .sidebar .nav-link {
            color: #333;
            padding: 10px 20px;
            display: flex;
            align-items: center;
        }
        .sidebar .nav-link:hover, .sidebar .nav-link.active {
            color: #0d6efd;
            background-color: #e9ecef;
        }
        .sidebar .nav-link i {
            margin-right: 10px;
            width: 20px;
            text-align: center;
        }
        
        /* Main Content */
        .main-content {
            margin-left: 250px;
            padding: 20px;
        }
        
        /* Dashboard Cards */
        .card-custom {
            color: white;
            border: none;
            border-radius: 4px;
            margin-bottom: 20px;
        }
        .card-custom .card-body {
            padding: 20px;
        }
        .card-custom .card-footer {
            background: rgba(0,0,0,0.1);
            border-top: none;
            padding: 10px 20px;
            font-size: 14px;
        }
        .bg-blue { background-color: #0d6efd; }
        .bg-yellow { background-color: #ffc107; color: #000; }
        .bg-green { background-color: #198754; }
        .bg-red { background-color: #dc3545; }
        
        .user-info {
            padding: 15px 20px;
            background: #e9ecef;
            position: absolute;
            bottom: 0;
            width: 100%;
            border-top: 1px solid #dee2e6;
            font-size: 14px;
        }
    </style>
</head>
<body>

    <!-- Top Navbar -->
    <nav class="navbar navbar-expand navbar-dark navbar-top">
        <a class="navbar-brand me-auto" href="#">SMK Pelita</a>
        <button class="btn btn-link text-white d-md-none" id="sidebarToggle">
            <i class="fas fa-bars"></i>
        </button>
        <ul class="navbar-nav ms-auto">
            <li class="nav-item dropdown">
                <a class="nav-link dropdown-toggle text-white" href="#" id="userDropdown" role="button" data-bs-toggle="dropdown">
                    Admin <i class="fas fa-user ms-1"></i>
                </a>
                <ul class="dropdown-menu dropdown-menu-end">
                    <li><a class="dropdown-item" href="logout.php"><i class="fas fa-sign-out-alt fa-sm fa-fw me-2 text-gray-400"></i> Logout</a></li>
                </ul>
            </li>
        </ul>
    </nav>

    <!-- Sidebar -->
    <div class="sidebar">
        <div class="nav-category">HOME</div>
        <a href="dashboard.php" class="nav-link active"><i class="fas fa-tachometer-alt text-primary"></i> Dashboard</a>
        
        <div class="nav-category">ADMIN</div>
        <a href="#" class="nav-link"><i class="fas fa-user text-primary"></i> User</a>
        <a href="#" class="nav-link"><i class="fas fa-key text-primary"></i> Ganti Password</a>
        
        <div class="nav-category">DATA</div>
        <a href="#" class="nav-link"><i class="fas fa-users text-primary"></i> Siswa</a>
        <a href="#" class="nav-link"><i class="fas fa-chalkboard-teacher text-primary"></i> Guru</a>
        <a href="#" class="nav-link"><i class="fas fa-book text-primary"></i> Mata Pelajaran</a>
        
        <div class="user-info">
            Logged in as:<br>
            <strong><?= htmlspecialchars($_SESSION['username']) ?></strong>
        </div>
    </div>

    <!-- Main Content -->
    <div class="main-content">
        <h2 class="mb-4">Dashboard</h2>
        <p class="text-muted">Home</p>

        <!-- Stats Cards -->
        <div class="row">
            <div class="col-md-3">
                <div class="card card-custom bg-blue">
                    <div class="card-body">
                        <h5>Jumlah Siswa</h5>
                        <h3><?= $total_siswa ?> Orang</h3>
                    </div>
                    <div class="card-footer d-flex justify-content-between align-items-center">
                        <a href="#" class="text-white text-decoration-none">View Details</a>
                        <i class="fas fa-angle-right"></i>
                    </div>
                </div>
            </div>
            <div class="col-md-3">
                <div class="card card-custom bg-yellow">
                    <div class="card-body">
                        <h5>Jumlah Guru</h5>
                        <h3><?= $total_guru ?> Orang</h3>
                    </div>
                    <div class="card-footer d-flex justify-content-between align-items-center">
                        <a href="#" class="text-dark text-decoration-none">View Details</a>
                        <i class="fas fa-angle-right text-dark"></i>
                    </div>
                </div>
            </div>
            <div class="col-md-3">
                <div class="card card-custom bg-green">
                    <div class="card-body">
                        <h5>Jumlah Siswa Lulus Ujian</h5>
                        <h3><?= $total_lulus ?> Orang</h3>
                    </div>
                    <div class="card-footer d-flex justify-content-between align-items-center">
                        <a href="#" class="text-white text-decoration-none">View Details</a>
                        <i class="fas fa-angle-right"></i>
                    </div>
                </div>
            </div>
            <div class="col-md-3">
                <div class="card card-custom bg-red">
                    <div class="card-body">
                        <h5>Jumlah Siswa Gagal Ujian</h5>
                        <h3><?= $total_gagal ?> Orang</h3>
                    </div>
                    <div class="card-footer d-flex justify-content-between align-items-center">
                        <a href="#" class="text-white text-decoration-none">View Details</a>
                        <i class="fas fa-angle-right"></i>
                    </div>
                </div>
            </div>
        </div>

        <!-- Chart Section -->
        <div class="card mt-4">
            <div class="card-header bg-white">
                <i class="fas fa-chart-bar me-1"></i> Grafik Batang Rangking Siswa
            </div>
            <div class="card-body">
                <canvas id="barChart" width="100%" height="30"></canvas>
            </div>
        </div>
    </div>

    <script src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.0/dist/js/bootstrap.bundle.min.js"></script>
    <script>
        // Chart.js script
        const ctx = document.getElementById('barChart');
        const labels = <?= json_encode($labels) ?>;
        const data = <?= json_encode($data) ?>;
        
        new Chart(ctx, {
            type: 'bar',
            data: {
                labels: labels,
                datasets: [{
                    label: 'Nilai Ujian',
                    data: data,
                    backgroundColor: '#0d6efd',
                    borderWidth: 1
                }]
            },
            options: {
                scales: {
                    y: {
                        beginAtZero: true,
                        max: 100
                    }
                },
                plugins: {
                    legend: {
                        display: false
                    }
                }
            }
        });
    </script>
</body>
</html>
