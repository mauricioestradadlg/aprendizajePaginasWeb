/*


Reto 1 - Conversion de Divisas

*Dolares a pesos ($17.06 MXN)

*Euros a pesos ($18.68 MXN)

*Libras a pesos ($21.59 MXN)

*Dolar canadiense a pesos ($12.08 MXN)

*Dolar australiano a pesos ($11.53 MXN)


*/

document.getElementById("input").onclick = function() {
    const divisa1 = document.getElementById('divisa1').value;
    const divisa2 = document.getElementById('divisa2').value;
    const cantidad = parseFloat(document.getElementById('cantidad').value);

    // Tasas de cambio ficticias (para propósitos de ejemplo)
    const conversiones = {
        mxn: { usd: 0.05, eur: 0.04, cad: 0.06, aud: 0.07 },
        usd: { mxn: 20, eur: 0.82, cad: 1.28, aud: 1.36 },
        eur: { mxn: 25, usd: 1.22, cad: 1.56, aud: 1.67 },
        cad: { mxn: 17, usd: 0.78, eur: 0.64, aud: 1.07 },
        aud: { mxn: 14, usd: 0.74, eur: 0.60, cad: 0.94 }
    };

    const resultado = cantidad * conversiones[divisa1][divisa2];
    
    document.getElementById('parrafo').textContent = "$ " + resultado;
}