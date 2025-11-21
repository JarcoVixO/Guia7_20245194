// Accediendo a referencias del formulario y boton
const formulario = document.forms["frmRegistro"];
const button = formulario.elements["btnRegistro"];

// Modal bootstrap
const modal = new bootstrap.Modal(document.getElementById("idModal"), {});
const bodyModal = document.getElementById("idBodyModal");

// Referencias a controles
const txtNombre = document.getElementById("idNombre");
const txtApellidos = document.getElementById("idApellidos");
const txtFecha = document.getElementById("idFechaNac");
const txtCorreo = document.getElementById("idCorreo");
const txtPass = document.getElementById("idPassword");
const txtPassRep = document.getElementById("idPasswordRepetir");
const cmbPais = document.getElementById("idCmPais");
const fileAvatar = document.getElementById("idArchivo");

// Checkboxes intereses
const intereses = [
    document.getElementById("idCkProgramacion"),
    document.getElementById("idCkBD"),
    document.getElementById("idCkRedes"),
    document.getElementById("idCkSeguridad")
];

// Radios carrera (por name)
const radiosCarrera = document.querySelectorAll('input[name="idRdCarrera"]');

// Regex correo
const regexCorreo = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const obtenerInteresesSeleccionados = function () {
    let seleccionados = [];
    for (const ck of intereses) {
        if (ck.checked) {
            const label = document.querySelector(`label[for="${ck.id}"]`);
            seleccionados.push(label ? label.textContent : ck.id);
        }
    }
    return seleccionados;
};

const obtenerCarreraSeleccionada = function () {
    for (const rd of radiosCarrera) {
        if (rd.checked) {
            const label = document.querySelector(`label[for="${rd.id}"]`);
            return label ? label.textContent : rd.id;
        }
    }
    return null;
};

const limpiarBodyModal = function () {
    while (bodyModal.firstChild) {
        bodyModal.removeChild(bodyModal.firstChild);
    }
};

const crearFila = function (tbody, campo, valor) {
    const tr = document.createElement("tr");

    const tdCampo = document.createElement("td");
    tdCampo.textContent = campo;

    const tdValor = document.createElement("td");
    tdValor.textContent = valor;

    tr.appendChild(tdCampo);
    tr.appendChild(tdValor);
    tbody.appendChild(tr);
};

const mostrarResultado = function (datos) {
    limpiarBodyModal();

    const table = document.createElement("table");
    table.setAttribute("class", "table table-striped");

    const thead = document.createElement("thead");
    const trHead = document.createElement("tr");

    const th1 = document.createElement("th");
    th1.textContent = "Campo";
    const th2 = document.createElement("th");
    th2.textContent = "Valor";

    trHead.appendChild(th1);
    trHead.appendChild(th2);
    thead.appendChild(trHead);

    const tbody = document.createElement("tbody");

    crearFila(tbody, "Nombres", datos.nombre);
    crearFila(tbody, "Apellidos", datos.apellidos);
    crearFila(tbody, "Fecha nacimiento", datos.fecha);
    crearFila(tbody, "Correo electrónico", datos.correo);
    crearFila(tbody, "Contraseña", datos.password);
    crearFila(tbody, "Intereses", datos.intereses);
    crearFila(tbody, "Carrera", datos.carrera);
    crearFila(tbody, "País de origen", datos.pais);
    crearFila(tbody, "Avatar", datos.avatar);

    table.appendChild(thead);
    table.appendChild(tbody);
    bodyModal.appendChild(table);

    modal.show();
};

const validarFormulario = function () {
    // a) Campos no vacios
    if (txtNombre.value.trim() === "") {
        alert("El campo Nombres no puede estar vacio");
        txtNombre.focus();
        return;
    }

    if (txtApellidos.value.trim() === "") {
        alert("El campo Apellidos no puede estar vacio");
        txtApellidos.focus();
        return;
    }

    if (txtFecha.value === "") {
        alert("Debe ingresar su fecha de nacimiento");
        txtFecha.focus();
        return;
    }

    if (txtCorreo.value.trim() === "") {
        alert("El campo Correo no puede estar vacio");
        txtCorreo.focus();
        return;
    }

    if (txtPass.value.trim() === "") {
        alert("El campo Contraseña no puede estar vacio");
        txtPass.focus();
        return;
    }

    if (txtPassRep.value.trim() === "") {
        alert("Debe repetir la contraseña");
        txtPassRep.focus();
        return;
    }

    // b) Fecha nacimiento no mayor a hoy
    const hoy = new Date();
    hoy.setHours(0, 0, 0, 0);
    const fechaNac = new Date(txtFecha.value);
    fechaNac.setHours(0, 0, 0, 0);

    if (fechaNac > hoy) {
        alert("La fecha de nacimiento no puede ser mayor a la fecha actual");
        txtFecha.focus();
        return;
    }

    // c) Validar correo con regex
    if (!regexCorreo.test(txtCorreo.value.trim())) {
        alert("El correo electrónico no tiene un formato valido");
        txtCorreo.focus();
        return;
    }

    // d) Password iguales
    if (txtPass.value !== txtPassRep.value) {
        alert("Las contraseñas no coinciden");
        txtPassRep.focus();
        return;
    }

    // e) Al menos un interes
    const interesesSel = obtenerInteresesSeleccionados();
    if (interesesSel.length === 0) {
        alert("Debe seleccionar al menos un interes");
        return;
    }

    // f) Carrera seleccionada
    const carreraSel = obtenerCarreraSeleccionada();
    if (!carreraSel) {
        alert("Debe seleccionar una carrera");
        return;
    }

    // g) Pais seleccionado
    if (cmbPais.value === "" || cmbPais.selectedIndex === 0) {
        alert("Debe seleccionar un pais de origen");
        cmbPais.focus();
        return;
    }

    // Archivo seleccionado
    if (!fileAvatar.files || fileAvatar.files.length === 0) {
        alert("Debe seleccionar una imagen de avatar");
        fileAvatar.focus();
        return;
    }

    // Si todo valido, construimos los datos y mostramos en modal
    const datos = {
        nombre: txtNombre.value.trim(),
        apellidos: txtApellidos.value.trim(),
        fecha: txtFecha.value,
        correo: txtCorreo.value.trim(),
        password: "********",
        intereses: interesesSel.join(", "),
        carrera: carreraSel,
        pais: cmbPais.options[cmbPais.selectedIndex].textContent,
        avatar: fileAvatar.files[0].name
    };

    mostrarResultado(datos);
};

// Evento click
button.onclick = () => {
    validarFormulario();
};
