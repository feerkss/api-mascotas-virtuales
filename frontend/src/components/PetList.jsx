function PetList({ pets, onDelete, onUpdate }) {
  const subirFelicidad = (pet) => {
    const nueva = {
      ...pet,
      happiness: Math.min(pet.happiness + 10, 100),
    };
    onUpdate(pet._id, nueva);
  };

  const bajarFelicidad = (pet) => {
    const nueva = {
      ...pet,
      happiness: Math.max(pet.happiness - 10, 0),
    };
    onUpdate(pet._id, nueva);
  };

  return (
    <div className="grid">
      {pets.map((pet) => (
        <div key={pet._id} className="card">
          
          <img src={pet.image} alt={pet.name} />

          <h3>{pet.name}</h3>
          <p>{pet.species}</p>

          <p>😊 {pet.happiness}</p>

          <div className="buttons">
            <button onClick={() => subirFelicidad(pet)}>➕</button>
            <button onClick={() => bajarFelicidad(pet)}>➖</button>
          </div>

          <button onClick={() => onDelete(pet._id)}>Eliminar</button>
        </div>
      ))}
    </div>
  );
}

export default PetList;