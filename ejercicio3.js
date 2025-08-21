//3. Tienes un array con los colores favoritos de estudiantes.Cuenta cuántas veces aparece cada color.

let colores = ["azul", "morado", "gris", "magenta", "amarillo", "verde", "rojo", "morado", "gris", "magenta", "amarillo", "verde", "rojo"];

let contadorColores = {};

for (let i = 0; i < colores.length; i++) {
    
    let color = colores[i];
    if (contadorColores[color]) {
        contadorColores[color] += 1;
    } else {
        contadorColores[color] = 1;
    }
}

console.log(contadorColores);
