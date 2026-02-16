// Clase Membresia - Representa el tipo de membresía del usuario
export class Membresia {
    constructor(tipo) {
        this.tipo = tipo; // 'basica' o 'premium'
    }

    // Obtiene el porcentaje de descuento según el tipo de membresía
    obtenerDescuento() {
        switch(this.tipo) {
            case 'premium':
                return 0.15; // 15%
            case 'basica':
            default:
                return 0; // 0%
        }
    }

    // Obtiene el nombre descriptivo de la membresía
    obtenerNombre() {
        switch(this.tipo) {
            case 'premium':
                return 'Premium (15% descuento)';
            case 'basica':
            default:
                return 'Básica (0% descuento)';
        }
    }
}
