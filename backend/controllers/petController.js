const Pet = require("../models/pet");

// GET /pets
exports.getPets = async (req, res) => {
  try {
    const pets = await Pet.find();
    res.json(pets);
  } catch (error) {
    res.status(500).json({ error: "Error al obtener mascotas" });
  }
};

// GET /pets/:id
exports.getPetById = async (req, res) => {
  try {
    const pet = await Pet.findById(req.params.id);

    if (!pet) {
      return res.status(404).json({ error: "Mascota no encontrada" });
    }

    res.json(pet);
  } catch (error) {
    res.status(500).json({ error: "Error al buscar mascota" });
  }
};

// POST /pets
exports.createPet = async (req, res) => {
  try {
    const newPet = new Pet(req.body);
    await newPet.save();

    res.status(201).json(newPet);
  } catch (error) {
    res.status(400).json({ error: "Error al crear mascota" });
  }
};

// PUT /pets/:id
exports.updatePet = async (req, res) => {
  try {
    const updatedPet = await Pet.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );

    if (!updatedPet) {
      return res.status(404).json({ error: "Mascota no encontrada" });
    }

    res.json(updatedPet);
  } catch (error) {
    res.status(400).json({ error: "Error al actualizar mascota" });
  }
};

// DELETE /pets/:id
exports.deletePet = async (req, res) => {
  try {
    const deletedPet = await Pet.findByIdAndDelete(req.params.id);

    if (!deletedPet) {
      return res.status(404).json({ error: "Mascota no encontrada" });
    }

    res.json({ mensaje: "Mascota eliminada" });
  } catch (error) {
    res.status(500).json({ error: "Error al eliminar mascota" });
  }
};