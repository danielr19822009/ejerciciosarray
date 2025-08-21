//1. Tienes un array con las calificaciones de 10 estudiantes. Calcula el promedio de todas las calificaciones.


function promedioNotas() {
  let calificaciones = [2.4, 3.3, 4.5, 3.8, 5.0, 4.8, 2.0, 1.0, 4.5, 3.5];
  let suma = 0;

  for (let index = 0; index < calificaciones.length; index++) {
    suma += calificaciones[index];
  }

  let resultado = suma / calificaciones.length;
  console.log("El promedio de calificaciones es: " + resultado);
}

promedioNotas();

