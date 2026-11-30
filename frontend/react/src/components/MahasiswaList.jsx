// Mini Project - Pertemuan 23-24-25: Komponen induk, merender banyak MahasiswaCard (sudah lengkap dari Pertemuan 17-18)
// key memakai _id dari MongoDB.

import MahasiswaCard from "./MahasiswaCard";

function MahasiswaList({ mahasiswa, onEdit, onHapus, isLoggedIn }) {
  if (mahasiswa.length === 0) {
    return <p className="empty">Tidak ada mahasiswa yang cocok.</p>;
  }

  return (
    <div className="mahasiswa-list">
      {mahasiswa.map((m) => (
        <MahasiswaCard
          key={m._id}
          nama={m.nama}
          nim={m.nim}
          onEdit={() => onEdit?.(m)}
          onHapus={() => onHapus?.(m)}
          isLoggedIn={isLoggedIn}
        />
      ))}
    </div>
  );
}

export default MahasiswaList;