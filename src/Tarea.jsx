//crear componente que cotize

import { useState } from "react";

function Tarea(){
    const [Total,setTotal] = useState(0)
    const [Cantidad,setCantidad] = useState(0)

       const agregarServicio = (precio) => {
        setCantidad(Cantidad + 1);
        setTotal(Total + precio);
    };


    return(
        <div>
            <h1>Servicios</h1>

            <button onClick={() => agregarServicio(50)}>Lavado</button>
            <button onClick={() =>agregarServicio(200)}>Planchado</button>
            <button onClick={() =>agregarServicio(100)}>Secado</button>

              <p>Cantidad: {Cantidad}</p>
            <p>Total: ${Total}</p>
        </div>
    )


}
export default Tarea;
//la cantidad debe sumar uno y el precio que estamos mandando