'Condicion de si se cumple o no la promesa'
const promesaCumplida = false;

'Se pasan 2 parametros en una promesa, uno para cuando se cumple y otro para cuando no se cumple'   
const promesa = new Promise((resolve, reject) => {
    setTimeout(() => {
         if(promesaCumplida){
             resolve('La promesa se cumplió');
         } else {
             reject('La promesa no se cumplió');
         }
         }, 2000); 
});  

'Aqui se imprime la condicion de la promesa, la funcion catch es para cuando no se'
'cumple la promesa y la funcion then es para cuando si se cumple la promesa'
promesa.then((mensaje) => {
    console.log(mensaje);
}).catch((error) => {
    console.error(error);
});