
import React, {useState} from 'react';

function Componente(){

    const [nombre, setNombre] = useState("Guest");
    const [cantidad, setCantidad] = useState(0);
    const [comentario, setComentario] = useState("");
    const [pago, setPago] = useState("Tarjeta");
    const [entrega, setEntrega] = useState("");

    function cambioNombre(event){
        setNombre(event.target.value);
    }

    function cambioCantidad(event){
        setCantidad(event.target.value);
    }

    function cambioComentario(event){
        setComentario(event.target.value);
    }

    function manejoPago(event){
        setPago(event.target.value);
    }

    function manejoEntrega(event){
        setEntrega(event.target.value);
    }

    return(<>
    <div>
        <input value ={nombre} onChange ={cambioNombre}></input>
        <p>Nombre: {nombre}</p>

        <input value ={cantidad} onChange ={cambioCantidad} type = "number"></input>
        <p>Cantidad: {cantidad}</p>

        <textarea value ={comentario} onChange ={cambioComentario} placeholder="Dejar instrucciones de entrega"></textarea>
        <p>Comentario: {comentario}</p>

        <select value = {pago} onChange = {manejoPago}>
            <option value = "">Selecciona una opcion</option>
            <option value = "Tarjeta">Tarjeta de Credito/Debito</option>
            <option value = "PayPal">PayPal</option>
            <option value = "Efectivo">Efectivo</option>
        </select>
        <p>Metodo de pago: {pago}</p>

        <label>
            <input 
                type = "radio" 
                value ="Recoger en Tienda" 
                checked={entrega === "Recoger en Tienda"} 
                onChange={manejoEntrega}/>
            Recoger en Tienda
        </label><br/>

        <label>
            <input
                type = "radio"
                value ="Pedido a Domicilio"
                checked={entrega === "Pedido a Domicilio"}
                onChange={manejoEntrega}/>
            Pedido a Domicilio
        </label>
        <p>Entrega: {entrega}</p>

    </div>
    
    </>);
}
export default Componente