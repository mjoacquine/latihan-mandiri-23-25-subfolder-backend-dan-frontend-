// Mini Project - Pertemuan 23-24-25: Komponen anak, menerima data lewat props

function MahasiswaCard({ nama, nim, onEdit, onHapus, isLoggedIn }) {
  return (
    <div className="card">
      <h3>{nama}</h3>
      <p>NIM: {nim}</p>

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

export default MahasiswaCard;