import { curso, estudiantes } from "./datos.js";
import reporte from "./calculos.js";

const nuevo = { ...estudiantes[0], nombre: "Ana María" };
const todos = [...estudiantes, nuevo];

console.log(`Curso: ${curso}`);
document.getElementById("curso").textContent = `Curso: ${curso}`;

const lista = document.getElementById("reportes");

todos.forEach((estudiante) => {
    const texto = reporte(estudiante);
    console.log(texto);

    const li = document.createElement("li");
    li.textContent = texto;
    lista.append(li);
});