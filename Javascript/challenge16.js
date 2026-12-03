// Reto 16 JS (Tienda Marketplace)


class Producto{
    constructor(id, nombre, precio, stock){
        this.id = id;
        this.nombre = nombre;
        this.precio = precio;
        this.stock = stock;
    }
    vender(cantidad){
        if(cantidad > 0 && cantidad <= this.stock){
            this.stock -= cantidad;
            window.alert("Venta realiza con exito!!! \nStock actual: " + this.stock);
        }
        else{
            window.alert("Hiciste algo mal :( ");
        }
    }
    
    resurtir(cantidad){
        if(cantidad > 0){
            this.stock += cantidad;
            window.alert("Haz resurtido mercancia!! \nStock actual: " + this.stock);
        }
        else {
            window.alert("Hiciste algo mal :( ");  
        }
    } 
}

const inventario = [];


function addProduct(){
    let num = parseInt(window.prompt("ID del Producto: "));
    let name = window.prompt("Nombre del Producto: ");
    let price = parseFloat(window.prompt("Precio del Producto: "));
    let stock = parseInt(window.prompt("Piezas Disponibles del Producto: "));

    let product = new Producto(num, name, price, stock);
    inventario.push(product);
    window.alert("Producto agregado con exito!!!");
}

function info(){
    console.log(inventario);
}

function sales(){
    let num = parseInt(window.prompt("Ingresa el ID del producto a vender: "));
    let amount = parseInt(window.prompt("Ingresa la cantidad de piezas que venderas: "));

    for (const product of inventario) {
        if (product.id === num) {
          product.vender(amount);
        }

}
}

function resurtido(){
    let num = parseInt(window.prompt("Ingresa el ID del producto que resurtiras: "));
    let amount = parseInt(window.prompt("Ingresa la cantidad de piezas que resurtiras: "));

    for (const product of inventario) {
        if (product.id === num) {
          product.resurtir(amount);
        }

}
}


cycle = true;

function continuar(){

    let seguir = window.prompt("Quieres hacer algo mas? \nPresiona 1 para continuar \nPresiona 2 para salir");

    if (seguir == 1){
        console.log("\n \n");
    }

    else if(seguir == 2){
        cycle = false;
    }
}

function main(){
    opciones = ["\n-Agregar nuevo producto (Presiona 1)", "\n-Vender un producto (Presiona 2)","\n-Resurtir mercancia (Presiona 3)","\n-Mostrar info de productos (Presiona 4)"];

    let market = window.prompt("Elige una opcion: " + opciones);

    switch(market){
        case '1':
            addProduct();
            break;
        case '2':
            sales();
            break;
        case '3':
            resurtido();
            break;
        case '4':
            info();
            break;
        default:
            console.error("Hiciste algo mal!");                
    }
}

while(cycle){
    main();
    continuar();
}