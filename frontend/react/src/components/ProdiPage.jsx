// Mini Project - Pertemuan 23-24-25: Halaman CRUD Program Studi (GET, POST, PUT, DELETE)

import { useEffect, useState } from "react";
import api from "../api/axiosInstance";
import ProdiForm from "./ProdiForm";
import ProdiList from "./ProdiList";
import LoginForm from "./LoginForm";

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;

function ProdiPage() {
  const [prodi, setProdi] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [editingProdi, setEditingProdi] = useState(null);
  const [isLoggedIn, setIsLoggedIn] = useState(!!localStorage.getItem("token"));

  function getPesanError(err, fallback) {
    if (err?.response?.status === 401) {
      localStorage.removeItem("token");
      setEditingProdi(null);
      setIsLoggedIn(false);
      return "Sesi tidak valid atau belum login (401). Silakan login ulang.";
    }
    return err?.response?.data?.message || fallback;
  }

  useEffect(() => {
    api
      .get("/prodi")
      .then((res) => {
        const dataList = Array.isArray(res.data) ? res.data : res.data?.data ?? [];
        setProdi(dataList);
        setError(null);
      })
      .catch((err) => {
        setError(getPesanError(err, "Gagal memuat data program studi."));
      })
      .finally(() => {
        setLoading(false);
      });
  }, []);

  async function handleTambah(prodiBaru) {
    try {
      const res = await api.post("/prodi", prodiBaru);
      const itemBaru = res.data?.data ?? res.data;
      setProdi((prev) => [...prev, itemBaru]);
    } catch (err) {
      alert(getPesanError(err, "Gagal menambah data program studi."));
    }
  }

  async function handleUpdate(id, dataUpdate) {
    try {
      const res = await api.put(`/prodi/${id}`, dataUpdate);
      const itemTerupdate = res.data?.data ?? res.data;
      setProdi((prev) =>
        prev.map((p) =>
          p._id === id ? { ...p, ...itemTerupdate, _id: itemTerupdate?._id ?? id } : p
        )
      );
      setEditingProdi(null);
    } catch (err) {
      alert(getPesanError(err, "Gagal mengubah data program studi."));
    }
  }

  async function handleHapus(item) {
    const namaProdi = item?.nama || "program studi ini";
    if (!window.confirm(`Yakin ingin menghapus program studi "${namaProdi}"?`)) return;

    try {
      await api.delete(`/prodi/${item._id}`);
      setProdi((prev) => prev.filter((p) => p._id !== item._id));
      if (editingProdi?._id === item._id) {
        setEditingProdi(null);
      }
    } catch (err) {
      alert(getPesanError(err, "Gagal menghapus data program studi."));
    }
  }

  function handleLogout() {
    localStorage.removeItem("token");
    setEditingProdi(null);
    setIsLoggedIn(false);
  }

  return (
    <>
      {isLoggedIn ? (
        <>
          <ProdiForm
            onTambah={handleTambah}
            onUpdate={handleUpdate}
            editingProdi={editingProdi}
            onBatalEdit={() => setEditingProdi(null)}
          />
          <button className="logout-button" onClick={handleLogout}>
            Logout
          </button>
        </>
      ) : (
        <LoginForm onLoginBerhasil={() => setIsLoggedIn(true)} />
      )}

      {loading && <p>Memuat...</p>}
      {error && <p className="error">{error}</p>}
      {!loading && !error && (
        <ProdiList
          prodi={prodi}
          onEdit={(item) => setEditingProdi(item)}
          onHapus={handleHapus}
          isLoggedIn={isLoggedIn}
        />
      )}

      <footer className="env-footer">Terhubung ke: {API_BASE_URL}</footer>
    </>
  );
}

export default ProdiPage;