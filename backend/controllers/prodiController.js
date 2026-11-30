// Mini Project - Pertemuan 13-14: Controller Prodi (sudah lengkap)

const Prodi = require("../models/prodiModel");

exports.getAll = async (req, res, next) => {
  try {
    const data = await Prodi.find();
    res.json(data);
  } catch (err) {
    next(err);
  }
};

exports.getById = async (req, res, next) => {
  try {
    const prodi = await Prodi.findById(req.params.id);
    if (!prodi) {
      return res.status(404).json({ message: "Data Prodi tidak ditemukan" });
    }
    res.json(prodi);
  } catch (err) {
    if (err.name === "CastError") {
      return res.status(404).json({ message: "Data Prodi tidak ditemukan" });
    }
    next(err);
  }
};

exports.create = async (req, res, next) => {
  try {
    const prodi = await Prodi.create(req.body);
    res.status(201).json(prodi);
  } catch (err) {
    next(err);
  }
};

exports.update = async (req, res, next) => {
  try {
    const prodi = await Prodi.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });
    if (!prodi) {
      return res.status(404).json({ message: "Data Prodi tidak ditemukan" });
    }
    res.json(prodi);
  } catch (err) {
    if (err.name === "CastError") {
      return res.status(404).json({ message: "Data Prodi tidak ditemukan" });
    }
    next(err);
  }
};

exports.remove = async (req, res, next) => {
  try {
    const prodi = await Prodi.findByIdAndDelete(req.params.id);
    if (!prodi) {
      return res.status(404).json({ message: "Data Prodi tidak ditemukan" });
    }
    res.status(204).send();
  } catch (err) {
    if (err.name === "CastError") {
      return res.status(404).json({ message: "Data Prodi tidak ditemukan" });
    }
    next(err);
  }
};