const mongoose = require("mongoose");

const mascotaSchema = new mongoose.Schema({
  nombre: String,
  tipo: String,
  felicidad: Number,
  comida: Number,
  limpieza: Number,
  imagen: String
});

module.exports = mongoose.model("Mascota", mascotaSchema);