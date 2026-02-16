import { CarritoService } from './services/CarritoService.js';

// Variables globales
let carritoService;
let membresiaActual = 'basica';

// Inicialización cuando el DOM está listo
document.addEventListener('DOMContentLoaded', () => {
    carritoService = new CarritoService();
    inicializarApp();
});

// Función principal de inicialización
function inicializarApp() {
    cargarLibrosEnSelect();
    configurarEventListeners();
    actualizarUI();
}

// Carga los libros disponibles en el select
function cargarLibrosEnSelect() {
    const selectLibro = document.getElementById('libro');
    const libros = carritoService.obtenerLibros();

    // Limpiar opciones existentes (excepto la primera)
    selectLibro.innerHTML = '<option value="">-- Seleccione un libro --</option>';

    // Agregar cada libro como opción
    libros.forEach(libro => {
        const option = document.createElement('option');
        option.value = libro.id;
        option.textContent = `${libro.nombre} - $${libro.precio.toFixed(2)}`;
        selectLibro.appendChild(option);
    });
}

// Configura todos los event listeners
function configurarEventListeners() {
    // Cambio de membresía
    document.getElementById('membresia').addEventListener('change', (e) => {
        membresiaActual = e.target.value;
        actualizarUI();
    });

    // Botón agregar al carrito
    document.getElementById('btnAgregar').addEventListener('click', agregarAlCarrito);

    // Botón finalizar compra
    document.getElementById('btnFinalizar').addEventListener('click', finalizarCompra);
}

// Función para agregar un libro al carrito
function agregarAlCarrito() {
    const libroId = document.getElementById('libro').value;
    const cantidad = parseInt(document.getElementById('cantidad').value);

    // Validación: debe seleccionar un libro
    if (!libroId) {
        mostrarAlerta('Por favor, seleccione un libro', 'warning');
        return;
    }

    // Validación: cantidad debe ser mayor a 0
    if (!cantidad || cantidad <= 0) {
        mostrarAlerta('La cantidad debe ser mayor a 0', 'warning');
        return;
    }

    try {
        // Agregar al carrito usando el servicio
        carritoService.agregarLibro(libroId, cantidad);
        
        // Actualizar la interfaz
        actualizarUI();
        
        // Resetear el formulario
        document.getElementById('libro').value = '';
        document.getElementById('cantidad').value = 1;
        
        // Mostrar mensaje de éxito
        mostrarAlerta('Libro agregado al carrito exitosamente', 'success');
        
    } catch (error) {
        mostrarAlerta(error.message, 'danger');
    }
}

// Función para eliminar un libro del carrito
function eliminarDelCarrito(libroId) {
    if (confirm('¿Está seguro de eliminar este libro del carrito?')) {
        carritoService.eliminarLibro(libroId);
        actualizarUI();
        mostrarAlerta('Libro eliminado del carrito', 'success');
    }
}

// Actualiza toda la interfaz (tabla + resumen)
function actualizarUI() {
    actualizarTablaCarrito();
    actualizarResumen();
}

// Actualiza la tabla del carrito
function actualizarTablaCarrito() {
    const tbody = document.getElementById('carritoBody');
    const carrito = carritoService.obtenerCarrito();

    // Si el carrito está vacío
    if (carrito.length === 0) {
        tbody.innerHTML = `
            <tr class="empty-message">
                <td colspan="7">El carrito está vacío</td>
            </tr>
        `;
        return;
    }

    // Construir las filas de la tabla
    let html = '';
    carrito.forEach(item => {
        const subtotal = item.calcularSubtotal();
        const descuento = carritoService.calcularDescuentoItem(item, membresiaActual);
        const total = subtotal - descuento;

        html += `
            <tr>
                <td>${item.libro.nombre}</td>
                <td>$${item.libro.precio.toFixed(2)}</td>
                <td>${item.cantidad}</td>
                <td>$${subtotal.toFixed(2)}</td>
                <td>$${descuento.toFixed(2)}</td>
                <td><strong>$${total.toFixed(2)}</strong></td>
                <td>
                    <button class="btn-danger" onclick="eliminarDelCarrito(${item.libro.id})">
                        Eliminar
                    </button>
                </td>
            </tr>
        `;
    });

    tbody.innerHTML = html;
}

// Actualiza el resumen financiero
function actualizarResumen() {
    const resumen = carritoService.calcularResumen(membresiaActual);

    document.getElementById('subtotalGeneral').textContent = `$${resumen.subtotal.toFixed(2)}`;
    document.getElementById('descuentoTotal').textContent = `$${resumen.descuentoTotal.toFixed(2)}`;
    document.getElementById('impuesto').textContent = `$${resumen.impuesto.toFixed(2)}`;
    document.getElementById('totalFinal').textContent = `$${resumen.total.toFixed(2)}`;

    // Habilitar/deshabilitar botón finalizar
    const btnFinalizar = document.getElementById('btnFinalizar');
    btnFinalizar.disabled = !carritoService.tieneItems();
}

// Finaliza la compra
function finalizarCompra() {
    if (!carritoService.tieneItems()) {
        mostrarAlerta('El carrito está vacío', 'warning');
        return;
    }

    const resumen = carritoService.calcularResumen(membresiaActual);
    const mensaje = `
        ¡Compra finalizada exitosamente!
        
        Total a pagar: $${resumen.total.toFixed(2)}
        
        Gracias por su compra.
    `;

    alert(mensaje);
    
    // Limpiar el carrito
    carritoService.limpiarCarrito();
    actualizarUI();
}

// Muestra alertas en la interfaz
function mostrarAlerta(mensaje, tipo) {
    // Eliminar alerta anterior si existe
    const alertaAnterior = document.querySelector('.alert');
    if (alertaAnterior) {
        alertaAnterior.remove();
    }

    // Crear nueva alerta
    const alerta = document.createElement('div');
    alerta.className = `alert alert-${tipo}`;
    alerta.textContent = mensaje;

    // Insertar antes del primer section
    const main = document.querySelector('main');
    const primerSection = main.querySelector('section');
    main.insertBefore(alerta, primerSection);

    // Eliminar después de 3 segundos
    setTimeout(() => {
        alerta.remove();
    }, 3000);
}

// Hacer la función eliminarDelCarrito global para que funcione desde el HTML
window.eliminarDelCarrito = eliminarDelCarrito;
