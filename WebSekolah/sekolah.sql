CREATE DATABASE IF NOT EXISTS db_sekolah;
USE db_sekolah;

CREATE TABLE `users` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `username` varchar(50) NOT NULL,
  `password` varchar(255) NOT NULL,
  `role` enum('admin','user') NOT NULL DEFAULT 'admin',
  PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

INSERT INTO `users` (`username`, `password`, `role`) VALUES
('admin', 'admin123', 'admin');

CREATE TABLE `siswa` (
  `nis` varchar(20) NOT NULL,
  `nama_siswa` varchar(100) NOT NULL,
  `kelas` varchar(50) DEFAULT NULL,
  PRIMARY KEY (`nis`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

CREATE TABLE `guru` (
  `nip` varchar(20) NOT NULL,
  `nama_guru` varchar(100) NOT NULL,
  `mata_pelajaran` varchar(100) DEFAULT NULL,
  PRIMARY KEY (`nip`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

CREATE TABLE `mata_pelajaran` (
  `id_mapel` int(11) NOT NULL AUTO_INCREMENT,
  `nama_mapel` varchar(100) NOT NULL,
  PRIMARY KEY (`id_mapel`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

CREATE TABLE `hasil_ujian` (
  `id_ujian` int(11) NOT NULL AUTO_INCREMENT,
  `nis` varchar(20) DEFAULT NULL,
  `id_mapel` int(11) DEFAULT NULL,
  `nilai` decimal(5,2) DEFAULT NULL,
  `status` enum('Lulus','Gagal') DEFAULT NULL,
  PRIMARY KEY (`id_ujian`),
  FOREIGN KEY (`nis`) REFERENCES `siswa`(`nis`) ON DELETE CASCADE,
  FOREIGN KEY (`id_mapel`) REFERENCES `mata_pelajaran`(`id_mapel`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- Dummy Data
INSERT INTO `siswa` (`nis`, `nama_siswa`, `kelas`) VALUES
('NIS001', 'Siswa 1', 'X'),
('NIS002', 'Siswa 2', 'X'),
('NIS003', 'Siswa 3', 'X'),
('NIS004', 'Siswa 4', 'XI'),
('NIS005', 'Siswa 5', 'XI'),
('NIS006', 'Siswa 6', 'XII'),
('NIS007', 'Siswa 7', 'XII');

INSERT INTO `hasil_ujian` (`nis`, `nilai`, `status`) VALUES
('NIS001', 85, 'Lulus'),
('NIS002', 90, 'Lulus'),
('NIS003', 75, 'Lulus'),
('NIS004', 88, 'Lulus'),
('NIS005', 92, 'Lulus'),
('NIS006', 45, 'Gagal'),
('NIS007', 80, 'Lulus');
