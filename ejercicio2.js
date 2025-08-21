//2. Dado un array de temperaturas registradas durante una semana, encuentra la temperatura máxima y mínima.


function temperaturas() {
   let temperaturas = [24, 33, 4.5, 38, 10.0, 48, 20, 10, 45, 35];
let suma = 0;

for (let index = 0; index < temperaturas.length; index++) {
  suma += temperaturas[index];
}

let resultado = suma / temperaturas.length;
console.log("El promedio de temperaturas es: " + resultado); 
}


temperaturas();