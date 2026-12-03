// Funcion Static en JS


/* 

 La funcion static en JavaScript es basicamente para
 mandar a llamar atributos y metodos de una clase
 sin la necesidad de instanciar objetos

*/

class Circulo {

    // Atributo static
    static PI = 3.1416;

    // Metodo static

    static diametro(radio){
        return radio * 2;
    }

    static circunferencia(radio){
        return 2 * this.PI * radio;
    }

    static area(radio){
        return this.PI * radio * radio;
    }


}


console.log("PI : " + Circulo.PI);
console.log("Diametro : " + Circulo.diametro(10));
console.log("Circunferencia : " + Circulo.circunferencia(10));
console.log("Area : " + Circulo.area(10));