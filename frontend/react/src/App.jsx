// Mini Project - Pertemuan 23-24-25: Konsumsi API sungguhan (Axios) & Autentikasi JWT
// Component tree (sudah lengkap dari Pertemuan 17-22): App (state) -> PageHeader, LoginForm|MahasiswaForm, SearchBar, MahasiswaList -> MahasiswaCard
// Routing ("/" & "/tentang") sudah lengkap.
// TODO 3: lengkapi pengambilan data (GET) dan pengiriman data (POST) di bawah ini.

import { useEffect, useState } from "react";
import { Routes, Route, useLocation } from "react-router-dom";
import "./App.css";
import api from "./api/axiosInstance";
import PageHeader from "./components/PageHeader";
import SearchBar from "./components/SearchBar";
import MahasiswaForm from "./components/MahasiswaForm";
import MahasiswaList from "./components/MahasiswaList";
import LoginForm from "./components/LoginForm";
import ProdiPage from "./components/ProdiPage";
import Tentang from "./components/Tentang";

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;

function DaftarMahasiswaPage() {
  const [mahasiswa, setMahasiswa] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [keyword, setKeyword] = useState("");
  const [editingMahasiswa, setEditingMahasiswa] = useState(null);
  const [isLoggedIn, setIsLoggedIn] = useState(!!localStorage.getItem("token"));

  function handleErrorApi(err, fallbackPesan) {
    if (err?.response?.status === 401) {
      localStorage.removeItem("token");
      setEditingMahasiswa(null);
      setIsLoggedIn(false);
      alert("Sesi berakhir atau tidak valid (401). Silakan login ulang.");
      return;
    }

    const pesanServer = err?.response?.data?.message;
    alert(pesanServer || fallbackPesan);
  }

  useEffect(() => {
    api
      .get("/mahasiswa")
      .then((res) => {
        const dataList = Array.isArray(res.data) ? res.data : res.data?.data ?? [];
        setMahasiswa(dataList);
      })
      .catch(() => {
        setError("Gagal memuat data mahasiswa");
      })
      .finally(() => {
        setLoading(false);
      });
  }, []);

  async function handleTambah(mahasiswaBaru) {
    try {
      const res = await api.post("/mahasiswa", mahasiswaBaru);
      const itemBaru = res.data?.data ?? res.data;
      setMahasiswa((prev) => [...prev, itemBaru]);
    } catch (err) {
      handleErrorApi(err, "Gagal menambah data mahasiswa.");
    }
  }

  async function handleUpdate(id, dataUpdate) {
    try {
      const res = await api.put(`/mahasiswa/${id}`, dataUpdate);
      const itemTerupdate = res.data?.data ?? res.data;
      setMahasiswa((prev) =>
        prev.map((m) =>
          m._id === id ? { ...m, ...itemTerupdate, _id: itemTerupdate?._id ?? id } : m
        )
      );
      setEditingMahasiswa(null);
    } catch (err) {
      handleErrorApi(err, "Gagal mengubah data mahasiswa.");
    }
  }

  async function handleHapus(item) {
    const namaTarget = item?.nama || "mahasiswa ini";
    if (!window.confirm(`Yakin ingin menghapus data ${namaTarget}?`)) return;

    try {
      await api.delete(`/mahasiswa/${item._id}`);
      setMahasiswa((prev) => prev.filter((m) => m._id !== item._id));
      if (editingMahasiswa?._id === item._id) {
        setEditingMahasiswa(null);
      }
    } catch (err) {
      handleErrorApi(err, "Gagal menghapus data mahasiswa.");
    }
  }

  function handleLogout() {
    localStorage.removeItem("token");
    setEditingMahasiswa(null);
    setIsLoggedIn(false);
  }

  const mahasiswaTersaring = mahasiswa.filter((m) =>
    (m?.nama ?? "").toLowerCase().includes(keyword.toLowerCase())
  );

  return (
    <>
      {isLoggedIn ? (
        <>
          <MahasiswaForm
            onTambah={handleTambah}
            onUpdate={handleUpdate}
            editingMahasiswa={editingMahasiswa}
            onBatalEdit={() => setEditingMahasiswa(null)}
          />
          <button className="logout-button" onClick={handleLogout}>
            Logout
          </button>
        </>
      ) : (
        <LoginForm onLoginBerhasil={() => setIsLoggedIn(true)} />
      )}

      <SearchBar keyword={keyword} onSearch={setKeyword} />

      {loading && <p>Memuat...</p>}
      {error && <p className="error">{error}</p>}
      {!loading && !error && (
        <MahasiswaList
          mahasiswa={mahasiswaTersaring}
          onEdit={(item) => setEditingMahasiswa(item)}
          onHapus={handleHapus}
          isLoggedIn={isLoggedIn}
        />
      )}

      <footer className="env-footer">Terhubung ke: {API_BASE_URL}</footer>
    </>
  );
}

function App() {
  const { pathname } = useLocation();

  const judulHalaman =
    pathname === "/prodi"
      ? "Program Studi"
      : pathname === "/tentang"
      ? "Tentang"
      : "Daftar Mahasiswa";

  return (
    <div className="app">
      <PageHeader judul={judulHalaman} />
      <Routes>
        <Route path="/" element={<DaftarMahasiswaPage />} />
        <Route path="/prodi" element={<ProdiPage />} />
        <Route path="/tentang" element={<Tentang />} />
      </Routes>
    </div>
  );
}

export default App;