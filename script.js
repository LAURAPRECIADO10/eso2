let estudiantes = [];
let grafica;

// Crear gráfica
function crearGrafica() {
    const ctx = document.getElementById("grafica").getContext("2d");

    grafica = new Chart(ctx, {
        type: "pie",
        data: {
            labels: ["Aprobados", "Reprobados"],
            datasets: [{
                data: [0, 0],
                backgroundColor: ["#4CAF50", "#F44336"]
            }]
        }
    });
}

// Agregar estudiante
function agregarEstudiante() {
    let nombre = document.getElementById("nombre").value;
    let nota = parseFloat(document.getElementById("nota").value);

    if (nombre === "" || isNaN(nota)) {
        alert("Complete los campos");
        return;
    }

    let estado = nota >= 3 ? "Aprobado" : "Reprobado";

    estudiantes.push({ nombre, nota, estado });

    mostrarTabla();
    calcularEstadisticas();

    document.getElementById("nombre").value = "";
    document.getElementById("nota").value = "";
}

// Mostrar tabla
function mostrarTabla() {
    let tabla = document.getElementById("tablaEstudiantes");
    tabla.innerHTML = "";

    estudiantes.forEach(est => {
        tabla.innerHTML += `
            <tr>
                <td>${est.nombre}</td>
                <td>${est.nota}</td>
                <td>${est.estado}</td>
            </tr>
        `;
    });
}

// Calcular estadísticas y actualizar gráfica
function calcularEstadisticas() {
    let total = estudiantes.length;
    let suma = 0;
    let aprobados = 0;
    let mejorNota = 0;

    estudiantes.forEach(est => {
        suma += est.nota;
        if (est.estado === "Aprobado") aprobados++;
        if (est.nota > mejorNota) mejorNota = est.nota;
    });

    let promedio = total > 0 ? (suma / total).toFixed(2) : 0;
    let reprobados = total - aprobados;
    let porcentaje = total > 0 ? ((aprobados / total) * 100).toFixed(2) : 0;

    document.getElementById("promedio").textContent = promedio;
    document.getElementById("aprobados").textContent = aprobados;
    document.getElementById("reprobados").textContent = reprobados;
    document.getElementById("mejorNota").textContent = mejorNota;
    document.getElementById("porcentaje").textContent = porcentaje;

    // Actualizar gráfica automáticamente
    grafica.data.datasets[0].data = [aprobados, reprobados];
    grafica.update();
}

// Iniciar gráfica cuando cargue la página
window.onload = function() {
    crearGrafica();
};