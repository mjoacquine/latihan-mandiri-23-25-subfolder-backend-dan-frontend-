// Mini Project - Pertemuan 23-24-25: Komponen item Program Studi

function ProdiCard({ nama, jenjang, onEdit, onHapus, isLoggedIn }) {
  return (
    <div className="card">
      <h3>{nama}</h3>
      <p>Jenjang: {jenjang}</p>

      {isLoggedIn && (
        <div className="card-actions">
          <button type="button" onClick={() => onEdit?.()}>
            Edit
          </button>
          <button type="button" onClick={() => onHapus?.()}>
            Hapus
          </button>
        </div>
      )}
    </div>
  );
}

export default ProdiCard;