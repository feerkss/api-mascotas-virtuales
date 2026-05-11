import { useState } from "react";

function PetForm({ onAdd }) {
  const [form, setForm] = useState({
    name: "",
    species: "",
    mood: "",
    age: "",
  });

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onAdd(form);

    setForm({
      name: "",
      species: "",
      mood: "",
      age: "",
    });
  };

  return (
    <form onSubmit={handleSubmit} className="form">
      <input name="name" placeholder="Nombre" value={form.name} onChange={handleChange} required />
      <input name="species" placeholder="Especie" value={form.species} onChange={handleChange} required />
      <input name="mood" placeholder="Estado de ánimo" value={form.mood} onChange={handleChange} required />
      <input name="age" type="number" placeholder="Edad" value={form.age} onChange={handleChange} required />

      <button type="submit">Agregar mascota</button>
    </form>
  );
}

export default PetForm;