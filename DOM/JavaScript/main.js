// Selección de elementos del DOM
const mainForm = document.getElementById("mainForm");
const nameIpt = document.getElementById("nameIpt");
const emailIpt = document.getElementById("emailIpt");
const ageIpt = document.getElementById("ageIpt");
const alertContainer = document.getElementById("alertContainer");
const clearBtn = document.getElementById("clearBtn");
const mainTitle = document.getElementById("mainTitle");

// Expresiones Regulares para las validaciones
const regexLetras = /^[a-zA-ZÁéíóúÁÉÍÓÚñÑ ]{3,}$/; // Solo letras, mínimo 3 caracteres
const regexEmail = /^[a-zA-Z0-8._%+-]+@[a-zA-Z0-8.-]+\.[a-zA-Z]{2,}$/; // Formato estándar de email
const regexEdad = /^[1-9]\d*$/; // Números enteros positivos (no permite 0 ni negativos ni letras)

// Función para renderizar alertas de Bootstrap
function mostrarAlerta(mensaje, tipo) {
    const alerta = document.createElement("div");
    alerta.className = `alert alert-${tipo} alert-dismissible fade show`;
    alerta.setAttribute("role", "alert");
    alerta.innerHTML = `
        ${mensaje}
        <button type="button" class="btn-close" data-bs-dismiss="alert" aria-label="Close"></button>
    `;
    alertContainer.appendChild(alerta);
}

// Evento principal para procesar el Formulario
mainForm.addEventListener("submit", (evento) => {
    evento.preventDefault();
    
    alertContainer.innerHTML = "";

    const nombreVal = nameIpt.value.trim();
    const emailVal = emailIpt.value.trim();
    const edadVal = ageIpt.value.trim();

    let formularioValido = true;

    // 1. Validación del Nombre
    if (!regexLetras.test(nombreVal)) {
        mostrarAlerta("<strong>Error en Nombre:</strong> Debe contener solo letras y tener al menos 3 caracteres.", "danger");
        formularioValido = false;
    }

    // 2. Validación del Email
    if (!regexEmail.test(emailVal)) {
        mostrarAlerta("<strong>Error en E-Mail:</strong> Por favor introduce un formato de correo válido (ejemplo@dominio.com).", "danger");
        formularioValido = false;
    }

    // 3. Validación de la Edad
    if (!regexEdad.test(edadVal)) {
        mostrarAlerta("<strong>Error en Edad:</strong> Debe ser un valor numérico y un número positivo.", "danger");
        formularioValido = false;
    }

    // Si todo pasa con éxito
    if (formularioValido) {
        mainTitle.textContent = "¡Formulario Enviado!";
        mainTitle.style.color = "green";
        mostrarAlerta("¡Todos los datos se han validado y enviado correctamente!", "success");
    } else {
        mainTitle.textContent = "Formulario Web";
        mainTitle.style.color = "black";
    }
});


clearBtn.addEventListener("click", () => {
    mainForm.reset(); // 
    alertContainer.innerHTML = ""; 
    mainTitle.textContent = "Formulario Web"; 
    mainTitle.style.color = "black";
});