# Sistema de Carrito de Biblioteca Digital - ASP.NET Core

Este proyecto integra un sistema completo de carrito de compras para una biblioteca digital en una aplicación ASP.NET Core.

## 🚀 Características

### Funcionalidades Principales
- ✅ Catálogo de libros con 7 títulos disponibles
- ✅ Sistema de carrito de compras interactivo
- ✅ Dos tipos de membresía (Básica y Premium)
- ✅ Cálculo automático de descuentos
- ✅ Gestión de cantidades y eliminación de items
- ✅ Resumen financiero detallado
- ✅ Interfaz responsive y moderna

### Sistema de Descuentos
1. **Descuento por Membresía Premium**: 15% sobre cada item
2. **Descuento por Compra Mayor**: 5% adicional si el subtotal > $100
3. **Descuento por Variedad**: 5% adicional si hay 3 o más libros diferentes

### Cálculo de Impuestos
- 15% de impuesto sobre (subtotal - descuentos)

## 📁 Estructura del Proyecto

```
Biblioteca/
├── Pages/
│   ├── Index.cshtml          # Página principal con la interfaz del carrito
│   └── Index.cshtml.cs        # Code-behind
├── wwwroot/
│   ├── css/
│   │   └── carrito.css       # Estilos personalizados
│   └── js/
│       ├── app.js            # Lógica principal de la aplicación
│       ├── models/
│       │   ├── Libro.js
│       │   ├── ItemCarrito.js
│       │   ├── Membresia.js
│       │   └── ResumenCarrito.js
│       └── services/
│           └── CarritoService.js  # Lógica de negocio
├── Program.cs
└── Biblioteca.csproj
```

## 🛠️ Instalación y Ejecución

### Requisitos Previos
- .NET 8.0 SDK o superior
- Visual Studio 2022 o VS Code con extensión C#

### Pasos para Ejecutar

1. **Navegar al directorio del proyecto:**
   ```bash
   cd Biblioteca
   ```

2. **Restaurar dependencias:**
   ```bash
   dotnet restore
   ```

3. **Ejecutar la aplicación:**
   ```bash
   dotnet run
   ```

4. **Abrir en el navegador:**
   - La aplicación se ejecutará en `https://localhost:5001` o `http://localhost:5000`
   - Abre tu navegador y accede a la URL mostrada en la consola

## 💻 Uso de la Aplicación

### Agregar Libros al Carrito
1. Selecciona tu tipo de membresía (Básica o Premium)
2. Elige un libro del catálogo
3. Especifica la cantidad deseada
4. Haz clic en "Agregar al Carrito"

### Gestionar el Carrito
- **Ver items**: La tabla muestra todos los libros agregados con detalles
- **Eliminar items**: Botón "Eliminar" en cada fila
- **Cambiar membresía**: Actualiza automáticamente los descuentos

### Finalizar Compra
- Revisa el resumen del pedido
- Haz clic en "Finalizar Compra"
- Confirma la compra y el carrito se vaciará

## 📚 Catálogo de Libros

| ID | Título | Precio |
|----|--------|--------|
| 1 | Programación en Java | $30.00 |
| 2 | Bases de Datos | $40.00 |
| 3 | Arquitectura de Software | $50.00 |
| 4 | JavaScript Avanzado | $35.00 |
| 5 | Python para Data Science | $45.00 |
| 6 | Machine Learning | $60.00 |
| 7 | Desarrollo Web Full Stack | $55.00 |

## 🎨 Características de Diseño

- **Diseño Moderno**: Gradientes púrpura y bordes redondeados
- **Responsive**: Adaptable a dispositivos móviles y tablets
- **Interactivo**: Efectos hover y transiciones suaves
- **Alertas**: Notificaciones visuales para acciones del usuario
- **Tabla Dinámica**: Actualización en tiempo real del carrito

## 🔧 Arquitectura del Código

### Patrón de Diseño
- **MVC (Model-View-Controller)**: Separación clara de responsabilidades
- **Módulos ES6**: Código JavaScript modular e importable
- **Programación Orientada a Objetos**: Clases para entidades del dominio

### Clases Principales

#### Modelos
- **Libro**: Representa un libro con id, nombre y precio
- **ItemCarrito**: Item individual del carrito con libro y cantidad
- **Membresia**: Tipo de membresía con lógica de descuentos
- **ResumenCarrito**: Resumen financiero del carrito

#### Servicios
- **CarritoService**: Gestión completa del carrito y cálculos

## 🐛 Solución de Problemas

### El carrito no se actualiza
- Verifica que JavaScript esté habilitado en tu navegador
- Abre la consola de desarrollador (F12) para ver errores

### Los módulos ES6 no cargan
- Asegúrate de que el servidor está sirviendo archivos .js con el Content-Type correcto
- Verifica que los paths de importación sean correctos

### Estilos no se aplican
- Verifica que el archivo `carrito.css` esté en `wwwroot/css/`
- Limpia la caché del navegador (Ctrl + F5)

## 📝 Notas Técnicas

- El carrito se mantiene en memoria (se pierde al recargar la página)
- Los precios están fijos en el código JavaScript
- Para producción, considera implementar:
  - Persistencia en base de datos
  - API backend para el catálogo
  - Autenticación de usuarios
  - Pasarela de pago real

## 🤝 Contribuciones

Este es un proyecto educativo. Siéntete libre de:
- Agregar más libros al catálogo
- Implementar nuevas reglas de descuento
- Mejorar la interfaz de usuario
- Agregar funcionalidades como búsqueda y filtros

## 📄 Licencia

Este proyecto es de código abierto y está disponible para uso educativo.

---

**Desarrollado con ❤️ usando ASP.NET Core y JavaScript moderno**
