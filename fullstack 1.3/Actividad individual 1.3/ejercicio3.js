let edad = 6;

if (typeof edad !== 'number' || isNaN(edad) || edad <= 0) {
    console.log("INGRESE EDAD VALIDA (Debe ser un número mayor a cero)");
} else {
    let mensaje = "";

    if (edad < 18) {
        mensaje = "PERSONA ES MENOR DE EDAD";
    } else if (edad < 65) {
        mensaje = "PERSONA ES ADULTO";
    } else if (edad < 85) {
        mensaje = "PERSONA ADULTO MAYOR";
    } else {
        mensaje = "PERSONA ES DE AÑOS DORADOS";
    }

    console.log("MENSAJE: " + mensaje);
}