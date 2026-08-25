let contactos = [];
let indiceEdicion = -1;

const formulario = document.getElementById("formularioContacto");
const nombre = document.getElementById("nombre");
const telefono = document.getElementById("telefono");
const correo = document.getElementById("correo");

const listaContactos = document.getElementById("listaContactos");
const buscador = document.getElementById("buscador");
const mensaje = document.getElementById("mensaje");

const tituloFormulario = document.getElementById("tituloFormulario");
const btnGuardar = document.getElementById("btnGuardar");
const btnCancelar = document.getElementById("btnCancelar");


// Mostrar contactos
function mostrarContactos(lista = contactos) {

    listaContactos.innerHTML = "";

    if (lista.length === 0) {

        listaContactos.innerHTML = `
            <tr>
                <td colspan="4" class="sin-contactos">
                    No hay contactos registrados.
                </td>
            </tr>
        `;

        return;
    }

    lista.forEach((contacto) => {

        const indiceReal = contactos.indexOf(contacto);

        const fila = document.createElement("tr");

        fila.innerHTML = `
            <td>${contacto.nombre}</td>
            <td>${contacto.telefono}</td>
            <td>${contacto.correo}</td>

            <td>
                <button
                    class="btn-editar"
                    onclick="editarContacto(${indiceReal})">
                    Editar
                </button>

                <button
                    class="btn-eliminar"
                    onclick="eliminarContacto(${indiceReal})">
                    Eliminar
                </button>
            </td>
        `;

        listaContactos.appendChild(fila);
    });
}


// Agregar o editar contacto
formulario.addEventListener("submit", function(event) {

    event.preventDefault();

    const nombreValor = nombre.value.trim();
    const telefonoValor = telefono.value.trim();
    const correoValor = correo.value.trim();


    // Validar nombre
    if (nombreValor.length < 2) {

        mostrarMensaje(
            "El nombre debe tener al menos 2 caracteres.",
            "error"
        );

        return;
    }


    // Validar teléfono
    const telefonoValido = /^[0-9+\-\s]{7,15}$/;

    if (!telefonoValido.test(telefonoValor)) {

        mostrarMensaje(
            "Ingresa un número de teléfono válido.",
            "error"
        );

        return;
    }


    // Validar correo
    const correoValido = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!correoValido.test(correoValor)) {

        mostrarMensaje(
            "Ingresa un correo electrónico válido.",
            "error"
        );

        return;
    }


    const contacto = {
        nombre: nombreValor,
        telefono: telefonoValor,
        correo: correoValor
    };


    // Agregar
    if (indiceEdicion === -1) {

        contactos.push(contacto);

        mostrarMensaje(
            "Contacto agregado correctamente.",
            "exito"
        );

    }

    // Editar
    else {

        contactos[indiceEdicion] = contacto;

        mostrarMensaje(
            "Contacto actualizado correctamente.",
            "exito"
        );

        cancelarEdicion();
    }


    formulario.reset();

    mostrarContactos();
});


// Editar contacto
function editarContacto(indice) {

    const contacto = contactos[indice];

    nombre.value = contacto.nombre;
    telefono.value = contacto.telefono;
    correo.value = contacto.correo;

    indiceEdicion = indice;

    tituloFormulario.textContent = "Editar contacto";

    btnGuardar.textContent = "Guardar cambios";

    btnCancelar.style.display = "inline-block";

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
}


// Cancelar edición
function cancelarEdicion() {

    indiceEdicion = -1;

    formulario.reset();

    tituloFormulario.textContent = "Agregar contacto";

    btnGuardar.textContent = "Agregar contacto";

    btnCancelar.style.display = "none";
}


// Botón cancelar
btnCancelar.addEventListener("click", cancelarEdicion);


// Eliminar contacto
function eliminarContacto(indice) {

    const confirmar = confirm(
        "¿Deseas eliminar este contacto?"
    );

    if (!confirmar) {
        return;
    }

    contactos.splice(indice, 1);

    mostrarContactos();

    mostrarMensaje(
        "Contacto eliminado correctamente.",
        "exito"
    );
}


// Buscar contactos
buscador.addEventListener("input", function() {

    const texto = buscador.value.toLowerCase().trim();

    const resultados = contactos.filter(function(contacto) {

        return (
            contacto.nombre.toLowerCase().includes(texto) ||
            contacto.telefono.includes(texto) ||
            contacto.correo.toLowerCase().includes(texto)
        );

    });

    mostrarContactos(resultados);
});


// Mostrar mensajes
function mostrarMensaje(texto, tipo) {

    mensaje.textContent = texto;

    mensaje.className = "mensaje " + tipo;

    mensaje.style.display = "block";

    setTimeout(function() {

        mensaje.style.display = "none";

    }, 3000);
}


// Mostrar la agenda al iniciar
mostrarContactos();