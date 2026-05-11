const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const Mascota = require("./models/Mascota");

const app = express();
app.use(express.json());
app.use(cors());


const mascotasIniciales = [
  {
    nombre: "PouDog",
    tipo: "Perro",
    felicidad: 80,
    comida: 70,
    limpieza: 60,
    imagen: "data:image/svg+xml,<svg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 100 100%22><text y=%22.9em%22 font-size=%2290%22>🐶</text></svg>"
  },
  {
    nombre: "PouCat",
    tipo: "Gato",
    felicidad: 60,
    comida: 50,
    limpieza: 80,
    imagen: "data:image/svg+xml,<svg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 100 100%22><text y=%22.9em%22 font-size=%2290%22>🐱</text></svg>"
  },
  {
    nombre: "PouFox",
    tipo: "Zorro",
    felicidad: 90,
    comida: 60,
    limpieza: 40,
    imagen: "data:image/svg+xml,<svg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 100 100%22><text y=%22.9em%22 font-size=%2290%22>🦊</text></svg>"
  }
];
async function cargarDatosIniciales() {
  const cantidad = await Mascota.countDocuments();

  if (cantidad === 0) {
    await Mascota.insertMany(mascotasIniciales);
    console.log("🐾 Mascotas iniciales cargadas");
  } else {
    console.log("📦 Ya hay mascotas en la BD");
  }
}

app.get("/pets", async (req, res) => {
  const mascotas = await Mascota.find();
  res.json(mascotas);
});

app.post("/pets", async (req, res) => {
  try {
    const { nombre, tipo, imagen } = req.body;
    
    // Generate a default SVG if imagen is just an emoji string or empty
    let imagenFinal = imagen;
    if (!imagenFinal) {
      imagenFinal = "data:image/svg+xml,<svg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 100 100%22><text y=%22.9em%22 font-size=%2290%22>🐾</text></svg>";
    } else if (imagenFinal.length <= 4 && !imagenFinal.startsWith("http") && !imagenFinal.startsWith("data:")) {
      // It's probably a raw emoji
      imagenFinal = `data:image/svg+xml,<svg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 100 100%22><text y=%22.9em%22 font-size=%2290%22>${imagenFinal}</text></svg>`;
    }

    const nuevaMascota = new Mascota({
      nombre: nombre || "Sin Nombre",
      tipo: tipo || "Personalizado",
      felicidad: 100,
      comida: 100,
      limpieza: 100,
      imagen: imagenFinal
    });

    await nuevaMascota.save();
    res.status(201).json(nuevaMascota);
  } catch (error) {
    res.status(500).json({ error: "Error al crear mascota" });
  }
});

app.put("/pets/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const { accion, nombre, tipo, imagen } = req.body;

    const mascota = await Mascota.findById(id);
    if (!mascota) return res.status(404).json({ error: "Mascota no encontrada" });

    if (accion) {
      if (accion === "comer") {
        mascota.comida = Math.min(100, mascota.comida + 10);
      } else if (accion === "banar") {
        mascota.limpieza = Math.min(100, mascota.limpieza + 10);
      } else if (accion === "jugar") {
        mascota.felicidad = Math.min(100, mascota.felicidad + 10);
      }
    } else {
      // Edición de propiedades (nombre, tipo, imagen)
      if (nombre) mascota.nombre = nombre;
      if (tipo) mascota.tipo = tipo;
      if (imagen) {
        let imagenFinal = imagen;
        if (imagenFinal.length <= 4 && !imagenFinal.startsWith("http") && !imagenFinal.startsWith("data:")) {
          imagenFinal = `data:image/svg+xml,<svg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 100 100%22><text y=%22.9em%22 font-size=%2290%22>${imagenFinal}</text></svg>`;
        }
        mascota.imagen = imagenFinal;
      }
    }

    await mascota.save();
    res.json(mascota);

  } catch (error) {
    res.status(500).json({ error: "Error al actualizar mascota" });
  }
});

app.delete("/pets/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const deletedPet = await Mascota.findByIdAndDelete(id);
    if (!deletedPet) {
      return res.status(404).json({ error: "Mascota no encontrada" });
    }
    res.json({ mensaje: "Mascota eliminada" });
  } catch (error) {
    res.status(500).json({ error: "Error al eliminar mascota" });
  }
});

mongoose.connect("mongodb://127.0.0.1:27017/mascotasdb")
  .then(async () => {
    console.log("✅ Mongo conectado");

    await cargarDatosIniciales(); // 👈 AQUÍ SE EJECUTA

    // Bajar stats cada 1 minuto (60000ms)
    setInterval(async () => {
      try {
        const mascotas = await Mascota.find();
        for (let m of mascotas) {
          m.comida = Math.max(0, m.comida - 10);
          m.felicidad = Math.max(0, m.felicidad - 10);
          m.limpieza = Math.max(0, m.limpieza - 10);
          await m.save();
        }
        console.log("⏱️ Stats de mascotas reducidos en -10%");
      } catch (err) {
        console.error("Error bajando stats:", err);
      }
    }, 60000);

    app.listen(3000, () => {
      console.log("🚀 Servidor en http://localhost:3000");
    });
  })
  .catch(err => console.log(err));