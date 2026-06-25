const TASA_INTERES = 0.08;

let clientes = JSON.parse(localStorage.getItem("clientes")) || [];

function guardar() {
    localStorage.setItem("clientes", JSON.stringify(clientes));
}

function fmt(valor) {
    return new Intl.NumberFormat('es-CO', {
        style: 'currency',
        currency: 'COP'
    }).format(valor);
}

function registrarCliente(e) {
    e.preventDefault();

    const numero = document.getElementById("numero").value.trim();
    const cedula = document.getElementById("cedula").value.trim();
    const nombre = document.getElementById("nombre").value.trim();
    const tipo = parseInt(document.getElementById("tipo").value);
    const valor = parseFloat(document.getElementById("valor").value);
    const cuotas = parseInt(document.getElementById("cuotas").value);

    const duplicado = clientes.find(c => c.cedula === cedula);

    if (duplicado) {
        alert("Ya existe un cliente con esa cédula.");
        return;
    }

    const cuotaCapital = valor / cuotas;
    const interesCuota = valor * TASA_INTERES;
    const cuotaTotal = cuotaCapital + interesCuota;
    const totalPagar = cuotaTotal * cuotas;
    const totalIntereses = totalPagar - valor;

    clientes.push({
        numero,
        cedula,
        nombre,
        tipo,
        valor,
        cuotas,
        cuotaCapital,
        interesCuota,
        cuotaTotal,
        totalPagar,
        totalIntereses
    });

    guardar();
    renderizar();

    document.getElementById("formCliente").reset();
}

function eliminarCliente(index) {
    if (!confirm("¿Eliminar este cliente?")) return;

    clientes.splice(index, 1);
    guardar();
    renderizar();
}

function limpiarTodo() {
    if (!confirm("¿Eliminar todos los registros?")) return;

    clientes = [];
    guardar();
    renderizar();
}

function renderizar() {

    const tbody = document.getElementById("tablaClientes");
    tbody.innerHTML = "";

    let totalCreditos = 0;
    let totalIntereses = 0;

    const conteo = {
        1: 0,
        2: 0,
        3: 0,
        4: 0
    };

    clientes.forEach((c, i) => {

        totalCreditos += c.valor;
        totalIntereses += c.totalIntereses;
        conteo[c.tipo]++;

        tbody.innerHTML += `
        <tr>
            <td>${i + 1}</td>
            <td><code>${c.numero}</code></td>
            <td>${c.cedula}</td>
            <td>${c.nombre}</td>
            <td>${nombreTipo(c.tipo)}</td>
            <td>${fmt(c.valor)}</td>
            <td>${c.cuotas}</td>
            <td>${fmt(c.cuotaCapital)}</td>
            <td>${fmt(c.interesCuota)}</td>
            <td>${fmt(c.cuotaTotal)}</td>
            <td>${fmt(c.totalPagar)}</td>
            <td>${fmt(c.totalIntereses)}</td>
            <td>
                <button class="btn-icon"
                    onclick="eliminarCliente(${i})">
                    ✕
                </button>
            </td>
        </tr>`;
    });

    document.getElementById("clientesCount").textContent =
        `${clientes.length} clientes registrados`;

    document.getElementById("totalCreditos").textContent =
        fmt(totalCreditos);

    document.getElementById("totalIntereses").textContent =
        fmt(totalIntereses);

    document.getElementById("viviendaCount").textContent = conteo[1];
    document.getElementById("estudiosCount").textContent = conteo[2];
    document.getElementById("vehiculoCount").textContent = conteo[3];
    document.getElementById("viajeCount").textContent = conteo[4];
}

function nombreTipo(tipo) {

    const tipos = {
        1: "Vivienda",
        2: "Estudios",
        3: "Vehículo",
        4: "Viaje"
    };

    return tipos[tipo];
}

document.addEventListener("DOMContentLoaded", () => {

    document
        .getElementById("formCliente")
        .addEventListener("submit", registrarCliente);

    document
        .getElementById("btnLimpiar")
        .addEventListener("click", limpiarTodo);

    document.getElementById("year").textContent =
        new Date().getFullYear();

    renderizar();
});