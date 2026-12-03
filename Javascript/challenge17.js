// Reto 17 JS ( SOFTWARE DE BANCO )

function randomNumber() {
    let numeroAleatorio = '';
  
    // Generar los primeros 9 dígitos de forma aleatoria
    for (let i = 0; i < 9; i++) {
      const digito = Math.floor(Math.random() * 10); // Número aleatorio entre 0 y 9
      numeroAleatorio += digito.toString(); // Agregar el dígito al número como string
    }
  
    // El último dígito no debe empezar con 0 para mantener la longitud de 10 dígitos
    const ultimoDigito = Math.floor(Math.random() * 9) + 1; // Número aleatorio entre 1 y 9
    numeroAleatorio += ultimoDigito.toString(); // Agregar el último dígito al número como string
  
    return parseInt(numeroAleatorio); // Convertir el número completo a entero
  }

class Cuenta{
    constructor(titular, tarjeta, contrasena, saldo){
        this.titular = titular;
        this.tarjeta = tarjeta;
        this.contrasena = contrasena;
        this.saldo = saldo;
    }

    transferencia(account, cantidad){
        if (cantidad > 0 && cantidad <= this.saldo) {
            this.saldo -= cantidad;
            account.saldo += cantidad;
            window.alert(`Se transfirieron $${cantidad} correctamente. Nuevo saldo: $${this.saldo}`);
        } else {
            window.alert("No se puede realizar la transferencia. Saldo insuficiente.");
        }
    }

    retiro(cantidad){
        if (cantidad > 0 && cantidad <= this.saldo) {
            this.saldo -= cantidad;
            window.alert(`Se retiraron $${cantidad} correctamente. Nuevo saldo: $${this.saldo}`);
        } else {
            window.alert("No se puede realizar el retiro. Saldo insuficiente.");
        }
    }
    }


const cuenta1 = new Cuenta("Mauricio", 1234567890, "Pinos364123", 10500);
const cuenta2 = new Cuenta("Eugenio", 1098765432, "GG1997", 25000 );
const cuenta3 = new Cuenta("Beatriz", 1234509876, "Aspen2010", 3000);

cuentas = [cuenta1, cuenta2, cuenta3];


function logIn(){
    let card = parseInt(window.prompt("Ingresa tu numero de tarjeta: "));
    let password = window.prompt("Ingresa tu contraseña: ");
    
    for (const account of cuentas){
        if(account.tarjeta === card && account.contrasena === password){
            ciclo = true;

            function interaccion(){
                options = ["\n-Realizar otra accion [Presiona 1] \n-Salir de la Cuenta [Presiona 2]"];
                let option = window.prompt("Quieres realizar otra opcion?" + options);
            
                if (option == '1'){
                    
                }
            
                else if (option == '2'){
                    ciclo = false;
                    menu();

                }
            }

            while(ciclo){
                window.alert("Bienvenid@ " + account.titular + "\nTu saldo es de: " + account.saldo);
                opciones = ["\n-Hacer transferencia (Presiona 1)", "\n-Hacer retiro (Presiona 2)",  "\n-Salir de la cuenta (Presiona 3)"];
                let opcion = window.prompt("Que deseas hacer: " + opciones);
                let amount;
                switch(opcion){
                    case '1':
                        //Hacer transferencia
                        let cantidadTransferir = parseFloat(window.prompt("Ingrese la cantidad a transferir: "));
                        let tarjetaDestino = parseInt(window.prompt("Ingrese el número de tarjeta: "));
                        let cuentaDestino = cuentas.find(cuenta => cuenta.tarjeta === tarjetaDestino);
                        
                        if (cuentaDestino) {
                            account.transferencia(cuentaDestino, cantidadTransferir);
                        } else {
                            window.alert("La cuenta destino no existe.");
                        }
                        interaccion();
                        break;
                    case '2':
                        //Hacer retiro
                        amount = parseFloat(window.prompt("Ingrese la cantidad a retirar: "));
                        account.retiro(amount);
                        interaccion();
                        break;
                    case '3':
                        ciclo = false;
                        menu();
                        break;    
                        
                }
            }
        }
    }
    
}

function signIn(){
    let name = window.prompt("Escribe tu nombre: ");
    let password = window.prompt("Crea tu contraseña: ");
    let money = parseFloat(window.prompt("Cuanto saldo tendras en la cuenta: "));
    let card = randomNumber();

    let cuentaNueva = new Cuenta(name, card, password, money);
    cuentas.push(cuentaNueva);
    window.alert("Cuenta creada con exito!!!");
    data = ["\nTitular: " + cuentaNueva.titular, "\nTarjeta: " + cuentaNueva.tarjeta, "\nContraseña: " + cuentaNueva.contrasena,"\nSaldo: $" + cuentaNueva.saldo];
    window.alert("Datos de la cuenta: " + data);
    continuar();

}


function menu(){
    opciones = ["\n-Iniciar Sesion (Presiona 1)", "\n-Crear Cuenta (Presiona 2)","\n-Salir del Programa (Presiona 3)"];
    let opcion = window.prompt("Bienvenido al app del Banco!!! \nElige una opcion: " + opciones);

    switch(opcion){
        case '1':
            logIn();
            break;
        case '2':
            signIn();
            break;
        case '3':
            cycle = false;
            break;        
    }
}


cycle = true;

function continuar(){

    let seguir = window.prompt("Quieres hacer algo mas? \nPresiona 1 para continuar \nPresiona 2 para salir");

    if (seguir == 1){
        menu();
    }

    else if(seguir == 2){
        cycle = false;
    }
}


while(cycle){
    menu();
}