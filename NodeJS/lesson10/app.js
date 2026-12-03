// Imprime la url principal y luego el subdominio que seria el path  

const miURL = new URL('https://www.proyectosmeg.mx/landingpage');

console.log(miURL.hostname);
console.log(miURL.pathname);
