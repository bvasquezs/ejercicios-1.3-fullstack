document.addEventListener("DOMContentLoaded", function() {
    var formulario = document.querySelector("form");

    if (formulario) {
        formulario.addEventListener("submit", function(e) {
            e.preventDefault();

            var inputs = formulario.querySelectorAll("input, textarea");
            var vacios = [];

            for (var i = 0; i < inputs.length; i++) {
                if (inputs[i].value.trim() === "") {
                    vacios.push(inputs[i].name || inputs[i].placeholder || "Campo " + (i + 1));
                }
            }

            if (vacios.length > 0) {
                alert("Por favor complete los siguientes campos: " + vacios.join(", "));
            } else {
                alert("Formulario enviado correctamente");
            }
        });
    }
});