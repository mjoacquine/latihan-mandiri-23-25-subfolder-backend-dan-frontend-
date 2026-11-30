// Mini Project - Pertemuan 23-24-25: Komponen daftar Program Studi
// key memakai _id dari MongoDB.

import ProdiCard from "./ProdiCard";

function ProdiList({ prodi, onEdit, onHapus, isLoggedIn }) {
  if (prodi.length === 0) {
    return <p className="empty">Belum ada data program studi.</p>;
  }

  return (
    <div className="prodi-list">
      {prodi.map((p) => (
        <ProdiCard
          key={p._id}
          nama={p.nama}
          jenjang={p.jenjang}
          onEdit={() => onEdit?.(p)}
          onHapus={() => onHapus?.(p)}
          isLoggedIn={isLoggedIn}
        />
      ))}
    </div>
  );
}

export default ProdiList;