// Rest reúne las notas en un arreglo.
export const promedio = (...notas) => {
    if (notas.length === 0) return 0;

    return notas.reduce(
        (suma, nota) => suma + nota, 0
    ) / notas.length;
};

// La nota mínima predeterminada es 13.
export const estado = (nota, minima = 13) =>
    nota >= minima ? "Aprobado" : "Desaprobado";

// Desestructuración y template literal.
const reporte = ({ nombre, notas }) => {
    const prom = promedio(...notas);

    return `${nombre}: ${prom.toFixed(1)} - ${estado(prom)}`;
};

export default reporte;