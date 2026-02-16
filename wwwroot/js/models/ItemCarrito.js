// Clase ItemCarrito - Representa un item en el carrito
export class ItemCarrito {
    constructor(libro, cantidad) {
        this.libro = libro;
        this.cantidad = cantidad;
    }

    // Calcula el subtotal de este item (precio * cantidad)
    calcularSubtotal() {
        return this.libro.precio * this.cantidad;
    }

    // Incrementa la cantidad del item
    incrementarCantidad(cantidadAdicional) {
        this.cantidad += cantidadAdicional;
    }
}
