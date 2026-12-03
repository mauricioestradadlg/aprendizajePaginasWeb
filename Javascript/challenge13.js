// Reto 13 (Figuras Geometricas con POO)


class Figuras {
    area(){}
    perimetro() {}
}

class Triangulo extends Figuras{

    constructor(base, altura, lado){
        super();
        this.base = base;
        this.altura = altura;
        this.lado = lado;
    }

    area() {
        return (this.base * this.altura) / 2; 
      }
    
      perimetro() {
        return this.base + this.lado + this.lado; }

}

class Circulo extends Figuras{

    constructor(radio){
        super();
        this.radio = radio;
    }

    area() {
        return Math.PI * Math.pow(this.radio, 2); 
      }
    
      perimetro() {
        return 2 * Math.PI * this.radio;
     }
}

class Cuadrado extends Figuras{
    constructor(lado1, lado2){
        super();
        this.lado1 = lado1;
        this.lado2 = lado2;
    }

    area(){
        return this.lado1 * this.lado2;
    }

    perimetro(){
        let lado3 = this.lado1;
        let lado4 = this.lado2;

        return this.lado1 + this.lado2 + lado3 + lado4;
    }
}

class Rectangulo extends Figuras{
    constructor(largo, ancho){
        super();
        this.largo = largo;
        this.ancho = ancho;
    }

    area(){
        return this.largo * this.ancho;
    }

    perimetro(){
        let lado1 = this.largo;
        let lado2 = this.ancho;

        return this.largo + this.ancho + lado1 + lado2;
    }
}

class Cilindro extends Figuras{
    constructor(radio, altura){
        super();
        this.radio = radio;
        this.altura = altura;
    }

    area(){
        return (2 * Math.PI * this.radio * this.altura) + (2 + Math.PI + Math.pow(this.radio, 2));
    }

    perimetro(){
        return Math.PI * Math.pow(this.radio, 2) * this.altura;
    }
}

cycle = true;

function continuar(){

    let seguir = window.prompt("Quieres hacer otro calculo? \nPresiona 1 para continuar \nPresiona 2 para salir");

    if (seguir == 1){
        console.log("\n \n");
    }

    else if(seguir == 2){
        cycle = false;
    }
}

function option1(){
    // Triangulo
    let b = parseFloat(window.prompt("Dame la base: "));

    let a = parseFloat(window.prompt("Dame la altura: "));

    let l = parseFloat(window.prompt("Dame el lado: "));

    const triangle = new Triangulo(b, a, l);

    console.log("Area del Triangulo: " + triangle.area());
    console.log("Perimetro del Triangulo: " + triangle.perimetro());
}

function option2(){
    //Circulo
    let radius = parseFloat(window.prompt("Dame el radio: "));

    const circle = new Circulo(radius);

    console.log("Area del Circulo: " + circle.area());
    console.log("Perimetro del Circulo: " + circle.perimetro());
}

function option3(){
    let l1 = parseFloat(window.prompt("Escribe el lado 1: "));
    let l2 = parseFloat(window.prompt("Escribe el lado 2: "));

    const square = new Cuadrado(l1, l2);

    console.log("Area del Cuadrado: " + square.area());
    console.log("Perimetro del Cuadrado: " + square.perimetro());
}

function option4(){
    let lenght = parseFloat(window.prompt("Dame el largo: "));
    let width = parseFloat(window.prompt("Dame el ancho: "));

    const rectangle = new Rectangulo(lenght, width);

    console.log("Area del Rectangulo: " + rectangle.area());
    console.log("Perimetro del Rectangulo: " + rectangle.perimetro());
}

function option5(){
    let r = parseFloat(window.prompt("Dame el radio: "));
    let h = parseFloat(window.prompt("Dame la altura: "));

    const cilinder = new Cilindro(r, h);

    console.log("Area del Cilindro: " + cilinder.area());
    console.log("Perimetro del Rectangulo: " + cilinder.perimetro());
}

function main() {
    figuras = ["\n1-Calcular Triangulo", "\n2-Calcular Circulo","\n3-Calcular Cuadrado","\n4-Calcular Rectangulo","\n5-Calcular Cilindro"];

    let geometria = window.prompt("Elige una opcion: " + figuras);

    switch(geometria){
        case '1':
            console.log("Triangulo");
            option1();
            break;
        case '2':
            console.log("Circulo");
            option2();
            break;
        case '3':
            console.log("Cuadrado");
            option3();
            break;
        case '4':
            console.log("Rectangulo");
            option4();
            break;
        case '5':
            console.log("Cilindro");
            option5();
            break;
        default:
            console.error("Hiciste algo mal!!!");
            break;    
    }
}

while(cycle){
    main();
    continuar();
}

