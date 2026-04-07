document.getElementById("formulario").addEventListener("submit", function(event) {
    event.preventDefault();

    let nombre = document.getElementById("nombre").value.trim();
    let correo = document.getElementById("correo").value.trim();
    let mensaje = document.getElementById("mensaje").value.trim();
    let respuesta = document.getElementById("respuesta");

    if (nombre === "" || correo === "" || mensaje === "") {
        respuesta.textContent = "Por favor, complete todos los campos.";
        respuesta.style.color = "red";
    } else {
        respuesta.textContent = "Formulario enviado correctamente. Gracias por contactarnos, " + nombre + ".";
        respuesta.style.color = "green";
    }
});