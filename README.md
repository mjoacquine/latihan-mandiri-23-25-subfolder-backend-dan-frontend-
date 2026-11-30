# Latihan Mandiri Pertemuan 23–24–25: CRUD Full Stack (Mahasiswa & Program Studi)

Repository ini berisi hasil  dari pengerjaan tugas Latihan Penugasan Mandiri Pertemuan 23, melengkapi  pengunaan fitur Edit & Hapus pada modul Mahasiswa dan menambahkan CRUD lengkap pada modul Program Studi.

# Identitas Diri
- Nama: Muhammad Joacquine Wirya Qurahman
- NPM : 2428240088

## Stack yang Dipilih
- Frontend: React (Vite), `react-router-dom`, dan Axios
- Backend: Node.js, Express.js, JWT (`jsonwebtoken`), dan MongoDB Atlas (`mongoose`)

## Langkah Menjalankan Project
1. Salin atau clone repository ke perangkat lokal.
2. Masuk ke folder backend, salin file .env.example lalu ubah namanya menjadi .env. Isi link MongoDB Atlas beserta username dan password-nya, lalu ganti secret token JWT dengan string acak.
3. Buka terminal di folder backend, jalankan npm install, lalu jalankan npm start (atau npm.cmd start di PowerShell) sampai server backend berjalan.
4. Masuk ke folder frontend/react, salin file .env.example lalu ubah namanya menjadi .env. Sesuaikan alamat URL server backend di dalamnya (misalnya http://localhost:3000 jika backend berjalan di port 3000).
5. Buka terminal baru di folder frontend/react, jalankan npm install, lalu jalankan npm run dev (atau npm.cmd run dev di PowerShell). Setelah server berjalan, buka link yang muncul di browser.
6. Pengunjung dapat melihat data, tetapi jika ingin melakukan CRUD pada Mahasiswa dan Program Studi harus login terlebih dahulu.
7. Contoh akun login: username "dosen" dan password "rahasia123".
