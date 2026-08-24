let num1 = 10;
let num2 = 5;

if (num1 > 0 && num2 > 0 && num1 !== num2) {
    let suma = num1 + num2;
    let resta = num1 - num2;
    let division = num1 / num2;
    let multiplicacion = num1 * num2;

    console.log("=== RESULTADOS OPERACIONES ===");
    console.log("Número 1: " + num1 + " | Número 2: " + num2);
    console.log("Suma: " + suma);
    console.log("Resta: " + resta);
    console.log("División: " + division);
    console.log("Multiplicación: " + multiplicacion);
} else {
    console.log("Error: Los números deben ser mayores a cero y diferentes.");
}