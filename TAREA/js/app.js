import estudiantes, { curso } from "./datos.js";
import reporte from "./calculos.js";

const cursoElemento = document.querySelector("#curso");
const listaReportes = document.querySelector("#reportes");

cursoElemento.textContent = `Curso: ${curso}`;

console.log(`Curso: ${curso}`);

estudiantes.forEach((estudiante) => {
    const elemento = document.createElement("li");

    elemento.textContent = reporte(estudiante);
    listaReportes.appendChild(elemento);

    console.log(reporte(estudiante));
});