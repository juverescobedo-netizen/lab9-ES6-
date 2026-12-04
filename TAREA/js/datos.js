export const curso = "Diseño de Interfaces";

const estudiantes = [
    { nombre: "Ana", notas: [16, 18, 15] },
    { nombre: "Luis", notas: [12, 10, 14] },
    { nombre: "Rosa", notas: [19, 17, 20] }
];

// Spread para copiar el objeto y cambiar el nombre.
const nuevo = {
    ...estudiantes[0],
    nombre: "Ana María"
};

// Spread para crear el arreglo con todos los estudiantes.
const todos = [...estudiantes, nuevo];

// Exportaciones.
export { todos };
export default todos;