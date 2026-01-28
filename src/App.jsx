import { useEffect,useState } from "react";
import "./App.css";
import Producto from "./Pelicula.jsx";
import F from "./assets/f.jpg";
import H from "./assets/H.jpg"
import L from "./assets/L.jpg"

function App() {
  const catalogo = [
           {id:1 , nombre:"Los juegos del hambre", categoria:"Ciencia ficcion", rating: 2, imagen:L},
        {id:2 , nombre:"Harry Potter", categoria:"Fantasía", rating: 5, imagen:H },
        {id:3 , nombre:"La familia del futuro", categoria:"Animada", rating: 5, imagen:F },
  ];
  const estadoInicial = parseInt(localStorage.getItem("Carrito")) || 0;
  const [rentas, setRentas] = useState(estadoInicial);

 useEffect(() => {
  localStorage.setItem("Carrito", JSON.stringify(rentas));
 }, [rentas]);
 
  const sumarRenta = (id) => {
    
    setRentas({
      ...rentas,
      [id]: (rentas[id] || 0) + 1,
    });
  };

  const totalRentas = Object.values(rentas).reduce(
    (acum, valor) => acum + valor,
    0
  );

  return (
    <div className="mainContainer">
      <h1>Cartelera Cinepolis</h1>

    
      <h2>Total de películas rentadas: 🎞️ {totalRentas}</h2>

      <div className="Catalogo">
        {catalogo.map((pe) => (
          <Producto
            key={pe.id}
            nombre={pe.nombre}
            categoria={pe.categoria}
            rating={pe.rating}
            foto={pe.imagen}
            rentas={rentas[pe.id] || 0}
            onRentar={() => sumarRenta(pe.id)}
          />
        ))}
      </div>
    </div>
  );
}

export default App;