function Tarjetas({nombre,eslogan,contacto,servicio}){
    return(
        <div>
            <h3>Empresa: {nombre}</h3>
            <p>Eslogan:{eslogan}</p>
            <p>Contacto: {contacto}</p>
            <p>Servicio: {servicio}</p>
            <button>Agregar al carrito</button>
        </div>
    )
}
export default Tarjetas