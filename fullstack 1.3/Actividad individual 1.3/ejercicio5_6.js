function convertirMayusculas(nombre, apellidos) {
    return {
        nombre: nombre.toUpperCase(),
        apellidos: apellidos.toUpperCase()
    };
}

function obtenerMontoFamiliar(nombre, apellidos, sueldoAnterior, tieneCargas) {
    let montoFamiliar = 0;

    if (tieneCargas) {
        if (sueldoAnterior <= 429899) {
            montoFamiliar = 16828;
        } else if (sueldoAnterior <= 627913) {
            montoFamiliar = 10327;
        } else if (sueldoAnterior <= 979330) {
            montoFamiliar = 3264;
        } else {
            montoFamiliar = 0;
        }
    }

    const personaFormato = convertirMayusculas(nombre, apellidos);
    console.log(`Al Trabajador ${personaFormato.nombre} ${personaFormato.apellidos} le corresponde valor de familiar (${montoFamiliar}) por su renta del semestre anterior que es: ${sueldoAnterior}`);

    return montoFamiliar;
}

function calcularTotalCargas(montoPorCarga, cantidadBeneficiarios) {
    return montoPorCarga * cantidadBeneficiarios;
}

function ejecutarProgramaPersona(nombre, apellidos, tieneCargasInput, cantidadCargas, sueldoActual, sueldoAnterior) {
    let montoPorCarga = obtenerMontoFamiliar(nombre, apellidos, sueldoAnterior, tieneCargasInput);
    let montoTotalCargas = calcularTotalCargas(montoPorCarga, cantidadCargas);
    let sueldoTotalMes = sueldoActual + montoTotalCargas;

    let datosNombre = convertirMayusculas(nombre, apellidos);

    let persona = {
        nombre: datosNombre.nombre,
        apellidos: datosNombre.apellidos,
        cargas: tieneCargasInput ? "si" : "no",
        cantidadCargas: cantidadCargas,
        sueldoAnterior: sueldoAnterior,
        montoPorCarga: montoPorCarga,
        montoTotalCargas: montoTotalCargas,
        sueldoTotalMes: sueldoTotalMes
    };

    console.log("\nLa persona de:");
    console.log(`Nombre: ${persona.nombre}`);
    console.log(`Apellidos: ${persona.apellidos}`);
    console.log(`Cargas (si/no): ${persona.cargas}`);
    console.log(`Cantidad de Cargas familiares: ${persona.cantidadCargas}`);
    console.log(`Está en el tramo que corresponde al ingreso del semestre anterior: ${persona.sueldoAnterior}`);
    console.log(`Le corresponde por carga familiar el monto: ${persona.montoPorCarga}`);
    console.log(`Le corresponde el monto total de carga familiar de: ${persona.montoTotalCargas}`);
    console.log(`Su sueldo del mes más las cargas familiares es de: ${persona.sueldoTotalMes}`);
}

ejecutarProgramaPersona("Bastián", "Pérez", true, 3, 550000, 400000);