import { Libro } from '../models/Libro.js';
import { ItemCarrito } from '../models/ItemCarrito.js';
import { Membresia } from '../models/Membresia.js';
import { ResumenCarrito } from '../models/ResumenCarrito.js';

// Servicio principal - Contiene toda la lógica de negocio
export class CarritoService {
    constructor() {
        this.carrito = []; // Lista de items en el carrito
        this.catalogoLibros = this.inicializarCatalogo();
    }

    // Inicializa el catálogo de libros disponibles
    inicializarCatalogo() {
        return [
            new Libro(1, 'Programación en Java', 30),
            new Libro(2, 'Bases de Datos', 40),
            new Libro(3, 'Arquitectura de Software', 50),
            new Libro(4, 'JavaScript Avanzado', 35),
            new Libro(5, 'Python para Data Science', 45),
            new Libro(6, 'Machine Learning', 60),
            new Libro(7, 'Desarrollo Web Full Stack', 55)
        ];
    }

    // Obtiene todos los libros del catálogo
    obtenerLibros() {
        return this.catalogoLibros;
    }

    // Busca un libro por su ID
    buscarLibroPorId(id) {
        return this.catalogoLibros.find(libro => libro.id === parseInt(id));
    }

    // Agrega un libro al carrito (o incrementa cantidad si ya existe)
    agregarLibro(libroId, cantidad) {
        // Validación: cantidad debe ser mayor a 0
        if (cantidad <= 0) {
            throw new Error('La cantidad debe ser mayor a 0');
        }

        const libro = this.buscarLibroPorId(libroId);
        if (!libro) {
            throw new Error('Libro no encontrado');
        }

        // Buscar si el libro ya existe en el carrito
        const itemExistente = this.carrito.find(item => item.libro.id === libro.id);

        if (itemExistente) {
            // Si ya existe, acumular la cantidad
            itemExistente.incrementarCantidad(cantidad);
        } else {
            // Si no existe, agregar nuevo item
            const nuevoItem = new ItemCarrito(libro, cantidad);
            this.carrito.push(nuevoItem);
        }

        return this.carrito;
    }

    // Elimina un libro del carrito
    eliminarLibro(libroId) {
        const index = this.carrito.findIndex(item => item.libro.id === parseInt(libroId));
        
        if (index !== -1) {
            this.carrito.splice(index, 1);
        }

        return this.carrito;
    }

    // Obtiene todos los items del carrito
    obtenerCarrito() {
        return this.carrito;
    }

    // Calcula el subtotal general (suma de todos los subtotales de items)
    calcularSubtotalGeneral() {
        return this.carrito.reduce((total, item) => {
            return total + item.calcularSubtotal();
        }, 0);
    }

    // Calcula el descuento total aplicando todas las reglas
    calcularDescuentoTotal(membresia) {
        const membresiaObj = new Membresia(membresia);
        const descuentoMembresia = membresiaObj.obtenerDescuento();
        const subtotalGeneral = this.calcularSubtotalGeneral();
        
        let descuentoTotal = 0;

        // Regla 1: Descuento por membresía (aplicado a cada item)
        this.carrito.forEach(item => {
            const subtotalItem = item.calcularSubtotal();
            descuentoTotal += subtotalItem * descuentoMembresia;
        });

        // Regla 2: Si el subtotal supera $100 → 5% adicional
        if (subtotalGeneral > 100) {
            descuentoTotal += subtotalGeneral * 0.05;
        }

        // Regla 3: Si hay 3 o más libros diferentes → 5% adicional
        const cantidadLibrosDiferentes = this.carrito.length;
        if (cantidadLibrosDiferentes >= 3) {
            descuentoTotal += subtotalGeneral * 0.05;
        }

        return descuentoTotal;
    }

    // Calcula el impuesto (15% sobre subtotal - descuentos)
    calcularImpuesto(membresia) {
        const subtotal = this.calcularSubtotalGeneral();
        const descuentos = this.calcularDescuentoTotal(membresia);
        const baseImponible = subtotal - descuentos;
        
        return baseImponible * 0.15; // 15% de impuesto
    }

    // Calcula el total final
    calcularTotalFinal(membresia) {
        const subtotal = this.calcularSubtotalGeneral();
        const descuentos = this.calcularDescuentoTotal(membresia);
        const impuesto = this.calcularImpuesto(membresia);
        
        return subtotal - descuentos + impuesto;
    }

    // Calcula el resumen completo del carrito
    calcularResumen(membresia) {
        const subtotal = this.calcularSubtotalGeneral();
        const descuentos = this.calcularDescuentoTotal(membresia);
        const impuesto = this.calcularImpuesto(membresia);
        const total = this.calcularTotalFinal(membresia);

        return new ResumenCarrito(subtotal, descuentos, impuesto, total);
    }

    // Calcula el descuento específico para un item
    calcularDescuentoItem(item, membresia) {
        const membresiaObj = new Membresia(membresia);
        const descuentoMembresia = membresiaObj.obtenerDescuento();
        const subtotalItem = item.calcularSubtotal();
        
        return subtotalItem * descuentoMembresia;
    }

    // Valida si el carrito tiene items
    tieneItems() {
        return this.carrito.length > 0;
    }

    // Limpia el carrito
    limpiarCarrito() {
        this.carrito = [];
    }
}
