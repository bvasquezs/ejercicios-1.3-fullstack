function generarArregloDobles(n) {
    if (n <= 0) return [];
    let arreglo = [1];
    for (let i = 1; i < n; i++) {
        arreglo.push(arreglo[i - 1] * 2);
    }
    return arreglo;
}

function obtenerMayor(arreglo) {
    return Math.max(...arreglo);
}

function obtenerDiaSemana(numeroDia) {
    const dias = ["Lunes", "Martes", "Miércoles", "Jueves", "Viernes", "Sábado", "Domingo"];
    if (numeroDia >= 1 && numeroDia <= 7) {
        return dias[numeroDia - 1];
    }
    return "Número fuera de rango (1 a 7)";
}

function buscarElemento(arreglo, elemento) {
    return arreglo.includes(elemento);
}

function ordenarAscendente(arreglo) {
    return arreglo.slice().sort((a, b) => a - b);
}

console.log("1. Arreglo dobles (largo 5):", generarArregloDobles(5));
console.log("2. Número mayor:", obtenerMayor([3, 45, 12, 99, 2, 8, 14, 5, 22, 1]));
console.log("3. Día 1:", obtenerDiaSemana(1));
console.log("4. ¿Existe el 50?:", buscarElemento([10, 20, 50], 50));
console.log("5. Orden ascendente:", ordenarAscendente([80, 5, 23, 1, 9]));