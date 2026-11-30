// Mini Project - Pertemuan 23-24-25: Controlled form tambah & edit Program Studi

import { useEffect, useState } from "react";

const JENJANG_OPTIONS = ["D3", "S1", "S2"];

function validate(form) {
  const errors = {};
  if (!form.nama.trim()) errors.nama = "Nama prodi wajib diisi";
  if (!JENJANG_OPTIONS.includes(form.jenjang)) {
    errors.jenjang = "Jenjang harus D3, S1, atau S2";
  }
  return errors;
}

function ProdiForm({ onTambah, onUpdate, editingProdi, onBatalEdit }) {
  const [form, setForm] = useState({ nama: "", jenjang: "S1" });
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});

  const isEditing = Boolean(editingProdi);
  const isInvalid = Object.keys(validate(form)).length > 0;

  useEffect(() => {
    if (editingProdi) {
      setForm({
        nama: editingProdi.nama || "",
        jenjang: editingProdi.jenjang || "S1",
      });
    } else {
      setForm({ nama: "", jenjang: "S1" });
    }
    setErrors({});
    setTouched({});
  }, [editingProdi]);

  function handleChange(e) {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  }

  function handleBlur(e) {
    const { name } = e.target;
    setTouched((prev) => ({ ...prev, [name]: true }));
    setErrors(validate(form));
  }

  function handleSubmit(e) {
    e.preventDefault();
    const validationErrors = validate(form);
    setErrors(validationErrors);
    setTouched({ nama: true, jenjang: true });
    if (Object.keys(validationErrors).length > 0) return;

    const dataProdi = {
      nama: form.nama.trim(),
      jenjang: form.jenjang,
    };

    if (isEditing) {
      onUpdate(editingProdi._id, dataProdi);
    } else {
      onTambah(dataProdi);
    }

    setForm({ nama: "", jenjang: "S1" });
    setTouched({});
    setErrors({});
  }

  return (
    <form className="prodi-form" onSubmit={handleSubmit} noValidate>
      <div className="field">
        <input
          name="nama"
          placeholder="Nama Program Studi"
          value={form.nama}
          onChange={handleChange}
          onBlur={handleBlur}
        />
        {touched.nama && errors.nama && <span className="error">{errors.nama}</span>}
      </div>

      <div className="field">
        <select
          name="jenjang"
          value={form.jenjang}
          onChange={handleChange}
          onBlur={handleBlur}
        >
          {JENJANG_OPTIONS.map((j) => (
            <option key={j} value={j}>
              {j}
            </option>
          ))}
        </select>
        {touched.jenjang && errors.jenjang && (
          <span className="error">{errors.jenjang}</span>
        )}
      </div>

      <div className="form-actions">
        <button type="submit" disabled={isInvalid}>
          {isEditing ? "Simpan" : "Tambah"}
        </button>

        {isEditing && (
          <button type="button" onClick={onBatalEdit}>
            Batal
          </button>
        )}
      </div>
    </form>
  );
}

export default ProdiForm;