// Mini Project - Pertemuan 13-14: Model Prodi (sudah lengkap)

const mongoose = require("mongoose");

const prodiSchema = new mongoose.Schema({
  nama: { type: String, required: true, trim: true },
  jenjang: { type: String, 
    enum: ["D3", "S1", "S2"],
    default: "S1" },
});

module.exports = mongoose.model("Prodi", prodiSchema);
