
//Listas Reutilizables
import PropTypes from 'prop-types';

function Lista2(props){

    const categoria = props.categoria;
    const listaProductos = props.articulos;

    const listaArticulos = listaProductos.map(articulo => 
    <li key={articulo.id}> 
    {articulo.nombre}: &nbsp;
    <b>{articulo.precio}</b></li>);

    return(<>
            <h3 className="categoria">{categoria}</h3>
            <ol className="articulos">{listaArticulos}</ol>
        </>);
}

Lista2.propTypes = {
    categoria: PropTypes.string,
    articulos: PropTypes.arrayOf(PropTypes.shape(
    {id: PropTypes.number,
     nombre: PropTypes.string,
     precio: PropTypes.number
    })),
}

Lista2.defaultProps = {
    categoria: "Categoria",
    articulos: [],
}

export default Lista2