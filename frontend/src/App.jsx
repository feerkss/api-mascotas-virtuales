import { useState, useEffect } from "react";
import "./App.css";

function App() {
  const [mascotas, setMascotas] = useState([]);
  const [nuevoNombre, setNuevoNombre] = useState("");
  const [nuevoTipo, setNuevoTipo] = useState("");
  const [nuevaImagen, setNuevaImagen] = useState("");
  
  const [editandoId, setEditandoId] = useState(null);
  const [editNombre, setEditNombre] = useState("");
  const [editTipo, setEditTipo] = useState("");
  const [editImagen, setEditImagen] = useState("");
  
  const [animacionActiva, setAnimacionActiva] = useState(null);

  const animacionEmojis = {
    comer: ["🍔", "🍕", "🍎", "🍗", "🌮"],
    banar: ["💧", "💦", "🫧", "🛁", "🧼"],
    jugar: ["🦴", "🎾", "🧸", "🪁", "🥎"]
  };

  const bancoEmojis = ["🐶", "🐱", "🦊", "🐻", "🐰", "🐯", "🐼", "🐸", "🐵", "🐧", "🐷", "🐭", "🐹", "🐮", "🦄", "🐉", "🦕", "🐢"];

  const cargarMascotas = () => {
    fetch("http://localhost:3000/pets")
      .then((res) => res.json())
      .then((data) => setMascotas(data))
      .catch((err) => console.error("Error al cargar mascotas:", err));
  };

  useEffect(() => {
    cargarMascotas();
    const intervalo = setInterval(() => {
      cargarMascotas();
    }, 15000); // Refresca cada 15 segundos para ver los stats bajar
    return () => clearInterval(intervalo);
  }, []);

  const actualizarAccionMascota = async (id, accion) => {
    try {
      setAnimacionActiva(accion);
      setTimeout(() => setAnimacionActiva(null), 2500);

      await fetch(`http://localhost:3000/pets/${id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ accion }),
      });
      cargarMascotas(); // vuelve a traer datos actualizados
    } catch (error) {
      console.error("Error al actualizar mascota:", error);
    }
  };

  const agregarMascota = async (e) => {
    e.preventDefault();
    if (!nuevoNombre.trim()) return;
    try {
      await fetch("http://localhost:3000/pets", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ nombre: nuevoNombre, tipo: nuevoTipo, imagen: nuevaImagen }),
      });
      setNuevoNombre("");
      setNuevoTipo("");
      setNuevaImagen("");
      cargarMascotas();
    } catch (error) {
      console.error("Error al agregar mascota:", error);
    }
  };

  const eliminarMascota = async (id) => {
    try {
      await fetch(`http://localhost:3000/pets/${id}`, { method: "DELETE" });
      cargarMascotas();
    } catch (error) {
      console.error("Error al eliminar mascota:", error);
    }
  };

  const guardarEdicion = async (id) => {
    try {
      const payload = { nombre: editNombre, tipo: editTipo };
      if (editImagen.trim() !== "") {
        payload.imagen = editImagen;
      }

      await fetch(`http://localhost:3000/pets/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      setEditandoId(null);
      cargarMascotas();
    } catch (error) {
      console.error("Error al editar mascota:", error);
    }
  };

  const iniciarEdicion = (m) => {
    setEditandoId(m._id);
    setEditNombre(m.nombre);
    setEditTipo(m.tipo);
    setEditImagen(""); // Dejamos vacío para no mostrar un SVG URI gigante
  };

  return (
    <div className="container">
      {animacionActiva && (
        <div className="animacion-overlay">
          {Array.from({ length: 30 }).map((_, i) => (
            <span 
              key={i} 
              className="particula"
              style={{
                left: `${Math.random() * 100}vw`,
                animationDuration: `${1.5 + Math.random()}s`,
                animationDelay: `${Math.random() * 0.5}s`,
                fontSize: `${2 + Math.random() * 2}rem`
              }}
            >
              {animacionEmojis[animacionActiva][Math.floor(Math.random() * animacionEmojis[animacionActiva].length)]}
            </span>
          ))}
        </div>
      )}

      <h1>🐾 Mascotas Virtuales</h1>

      <form className="agregar-form" onSubmit={agregarMascota}>
        <div className="inputs-grupo">
          <input
            type="text"
            placeholder="Nombre de la nueva mascota..."
            value={nuevoNombre}
            onChange={(e) => setNuevoNombre(e.target.value)}
          />
          <input
            type="text"
            placeholder="Tipo de animal (ej. Perro)"
            value={nuevoTipo}
            onChange={(e) => setNuevoTipo(e.target.value)}
          />
          <input
            type="text"
            placeholder="Emoji o URL (Opcional)"
            value={nuevaImagen}
            onChange={(e) => setNuevaImagen(e.target.value)}
          />
          <button type="submit">Agregar Mascota ➕</button>
        </div>
        
        <div className="banco-emojis">
          <span className="banco-titulo">Elige un emoji rápido:</span>
          <div className="emojis-lista">
            {bancoEmojis.map((emoji, index) => (
              <button 
                key={index} 
                type="button" 
                className={`emoji-btn ${nuevaImagen === emoji ? 'seleccionado' : ''}`}
                onClick={() => setNuevaImagen(emoji)}
              >
                {emoji}
              </button>
            ))}
          </div>
        </div>
      </form>

      <div className="grid">
        {mascotas.map((m) => (
          <div key={m._id} className="card">
            {editandoId === m._id ? (
              <div className="edicion-card">
                <input
                  type="text"
                  value={editNombre}
                  onChange={(e) => setEditNombre(e.target.value)}
                  placeholder="Nuevo nombre"
                />
                <input
                  type="text"
                  value={editTipo}
                  onChange={(e) => setEditTipo(e.target.value)}
                  placeholder="Nuevo tipo"
                />
                <input
                  type="text"
                  value={editImagen}
                  onChange={(e) => setEditImagen(e.target.value)}
                  placeholder="Nuevo emoji / URL"
                />
                <div className="banco-emojis-edicion">
                  {bancoEmojis.map((emoji, index) => (
                    <button 
                      key={index} 
                      type="button" 
                      className="emoji-btn"
                      onClick={() => setEditImagen(emoji)}
                    >
                      {emoji}
                    </button>
                  ))}
                </div>
                <div className="botones-edicion">
                  <button className="btn-guardar" onClick={() => guardarEdicion(m._id)}>Guardar 💾</button>
                  <button className="btn-cancelar" onClick={() => setEditandoId(null)}>Cancelar ❌</button>
                </div>
              </div>
            ) : (
              <>
                <div className="acciones-superiores">
                  <button className="btn-editar" onClick={() => iniciarEdicion(m)}>✏️</button>
                  <button className="btn-eliminar" onClick={() => eliminarMascota(m._id)}>🗑️</button>
                </div>

                <img src={m.imagen} alt={m.nombre} />
                <h2>{m.nombre}</h2>
                <p>{m.tipo}</p>

                {/* FELICIDAD */}
                <p>❤️ {m.felicidad}</p>
                <div className="barra">
                  <div style={{ width: `${m.felicidad}%` }} className="progreso"></div>
                </div>

                {/* COMIDA */}
                <p>🍔 {m.comida}</p>
                <div className="barra">
                  <div style={{ width: `${m.comida}%` }} className="progreso comida"></div>
                </div>

                {/* LIMPIEZA */}
                <p>🚿 {m.limpieza}</p>
                <div className="barra">
                  <div style={{ width: `${m.limpieza}%` }} className="progreso limpieza"></div>
                </div>

                <div className="botones">
                  <button onClick={() => actualizarAccionMascota(m._id, "jugar")}>Jugar 🎾</button>
                  <button onClick={() => actualizarAccionMascota(m._id, "comer")}>Comer 🍔</button>
                  <button onClick={() => actualizarAccionMascota(m._id, "banar")}>Duchar 🚿</button>
                </div>
              </>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;