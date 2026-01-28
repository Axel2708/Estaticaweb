import Button from "./Button";

function Pelicula({ nombre, categoria, rating, foto, rentas, onRentar }) {
  const estiloCard = {
    backgroundColor: rating < 3 ? "#8A244B" : "rgb(49, 77, 153)",
  };

  return (
    <div className="containerProducto" style={estiloCard}>
      <div className="containerImg">
        <img src={foto} alt="Imagen del Producto" />
      </div>

      <div className="cardInfo">
        <h3>Pelicula: {nombre}</h3>
        <p>Categoria: {categoria}</p>
        <p>Rating: 🌟{rating}</p>

        <Button onClick={onRentar} />
        <p>Rentas: {rentas}</p>
      </div>
    </div>
  );
}

export default Pelicula;