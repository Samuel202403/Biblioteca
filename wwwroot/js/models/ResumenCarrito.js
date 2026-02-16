// Clase ResumenCarrito - Representa el resumen financiero del carrito
export class ResumenCarrito {
    constructor(subtotal, descuentoTotal, impuesto, total) {
        this.subtotal = subtotal;
        this.descuentoTotal = descuentoTotal;
        this.impuesto = impuesto;
        this.total = total;
    }

    // Formatea un valor numérico como moneda
    static formatearMoneda(valor) {
        return `$${valor.toFixed(2)}`;
    }
}
