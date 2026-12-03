// Reto 15 JS (Software de Libros)

/*

 "Agregar Libro a Biblioteca (Presiona 1)",
 "Calcular precio de alquiler de un libro (Presiona 2)",
 "Mostrar Informacion de un libro en especifico (Presiona 3)


*/

class Libro{
    constructor(titulo, autor, paginas, stock, categoria){
        this.titulo = titulo;
        this.autor = autor;
        this.paginas = paginas;
        this.stock = stock;
        this.categoria = categoria;
       
    }
}

class Programacion extends Libro{
    constructor(titulo, autor, paginas, stock, categoria){
        super(titulo, autor, paginas, stock)
        this.categoria = "Programacion";
    }
}

class Matematicas extends Libro{
    constructor(titulo, autor, paginas, stock, categoria){
        super(titulo, autor, paginas, stock)
        this.categoria = "Matematicas";
    }
}

class Fisica extends Libro{
    constructor(titulo, autor, paginas, stock, categoria){
        super(titulo, autor, paginas, stock)
        this.categoria = "Fisica";
    }
}

// Listas de libros
coding = [];
math = [];
physics = [];

function addLibro(){
    categorias = ["\n-Matematicas (Presiona 1)", "\n-Programacion (Presiona 2)","\n-Fisica (Presiona 3)"];
    let categoria = window.prompt("De que categoria sera tu libro: " + categorias);
    let title;
    let author;
    let pages;
    let copies;
    let nuevoLibro;
    switch(categoria) {
        case '1':
            title = window.prompt("Titulo del Libro: ");
            author = window.prompt("Autor del Libro: ");
            pages = parseInt(window.prompt("Numero de paginas: "));
            copies = parseInt(window.prompt("Numero de copias disponibles: "));
            nuevoLibro = new Matematicas(title, author, pages, copies);
            math.push(nuevoLibro);
            window.alert("Libro agregado con exito!");
            break;
        case '2':
            title = window.prompt("Titulo del Libro: ");
            author = window.prompt("Autor del Libro: ");
            pages = parseInt(window.prompt("Numero de paginas: "));
            copies = parseInt(window.prompt("Numero de copias disponibles: "));
            nuevoLibro = new Programacion(title, author, pages, copies);
            coding.push(nuevoLibro);
            window.alert("Libro agregado con exito!");
            break;
        case '3':
            title = window.prompt("Titulo del Libro: ");
            author = window.prompt("Autor del Libro: ");
            pages = parseInt(window.prompt("Numero de paginas: "));
            copies = parseInt(window.prompt("Numero de copias disponibles: "));
            nuevoLibro = new Fisica(title, author, pages, copies);
            physics.push(nuevoLibro);
            window.alert("Libro agregado con exito!");
            break;
    }
}

function infoBooks(){
    categorias = ["\n-Matematicas (Presiona 1)", "\n-Programacion (Presiona 2)","\n-Fisica (Presiona 3)"];
    let categoria = window.prompt("Elige una categoria: " + categorias);

    switch(categoria){
        case '1':
            console.log(math);
            break;
        case '2':
            console.log(coding);
            break;
        case '3':
            console.log(physics);
            break;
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
    opciones = ["\n-Agregar Libro a Biblioteca (Presiona 1)", "\n-Ver precios de Alquiler (Presiona 2)", "\n-Mostrar informacion de un libro en especifico (Presiona 3)" ];
    window.alert("Bienvenido al Software de Libros!!");
    let option = window.prompt("Elige una opcion: " + opciones);

    if (option == 1){
        addLibro();
    }
    else if(option == 2){
        window.alert("$100 para alquilar un libro \nDuracion: 1 semana");
    }
    else if(option == 3){
        infoBooks();
    }
    else{
        window.alert("ELIGE UNA OPCION VALIDA!!!");
    }
}

while(cycle){
    main();
    continuar();
}