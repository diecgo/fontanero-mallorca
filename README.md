# Calderas Mallorca - CalderaExpert Palma

Sitio web profesional para servicios de calderas en Palma de Mallorca.

---

## 🎉 Estado del Proyecto: LISTO PARA USAR

**Última actualización**: 9 de febrero de 2026  
**Versión**: 2.0

---

## ✨ Características Implementadas

### ✅ Sistema de Filtros Inteligente

- Filtrado por marca, tipo y potencia
- Ordenamiento por precio y eficiencia
- Contador de resultados en tiempo real
- Interfaz responsive y moderna

### ✅ Formularios con Email Automático

- 3 formularios configurados con FormSubmit
- Recepción de solicitudes por email
- Sin necesidad de backend
- Protección anti-spam incluida

### ✅ Diseño Profesional

- Responsive design (móvil, tablet, desktop)
- Dark mode incluido
- Animaciones suaves
- Tipografía moderna (Inter)

---

## 🚀 Inicio Rápido

### 1. Lee la Documentación

Empieza por aquí: **[`GUIA-RAPIDA.md`](GUIA-RAPIDA.md)**

### 2. Configuración Mínima Requerida

```bash
# Solo necesitas cambiar el email en 3 archivos:
# - index.html
# - instalacion.html
# - contacto.html

# Buscar: info@calderaexpertpalma.com
# Reemplazar: tu-email-real@ejemplo.com
```

### 3. Subir al Servidor

Sube todos los archivos a tu hosting y listo.

---

## 📚 Documentación Completa

| Documento | Descripción |
|-----------|-------------|
| [`INDICE.md`](INDICE.md) | 📍 **Empieza aquí** - Navegación de documentos |
| [`GUIA-RAPIDA.md`](GUIA-RAPIDA.md) | 🚀 3 pasos para activar todo |
| [`ACTIVAR-FORMSUBMIT.md`](ACTIVAR-FORMSUBMIT.md) | 📧 Guía completa de FormSubmit |
| [`CONFIGURACION-FORMULARIOS.md`](CONFIGURACION-FORMULARIOS.md) | 🔄 Alternativas a FormSubmit |
| [`RESUMEN-FINAL.md`](RESUMEN-FINAL.md) | 📊 Resumen de implementaciones |

---

## 📁 Estructura del Proyecto

```
Calderas-Mallorca/
│
├── 📄 Páginas Principales
│   ├── index.html              # Página de inicio
│   ├── venta.html              # Catálogo con filtros
│   ├── instalacion.html        # Servicios de instalación
│   ├── reparacion.html         # Servicios de reparación
│   ├── contacto.html           # Contacto
│   └── producto.html           # Detalle de producto
│
├── 📁 JavaScript
│   └── js/filters.js           # Sistema de filtrado
│
├── 📁 Estilos
│   └── styles/                 # CSS y recursos
│
└── 📚 Documentación
    ├── INDICE.md
    ├── GUIA-RAPIDA.md
    ├── ACTIVAR-FORMSUBMIT.md
    ├── CONFIGURACION-FORMULARIOS.md
    └── RESUMEN-FINAL.md
```

---

## 🎯 Características por Página

### 🏠 index.html

- Hero section con gradiente
- Formulario de contacto rápido ⭐
- Presentación de servicios
- Testimonios de clientes

### 🛒 venta.html

- Catálogo de productos
- Filtros inteligentes ⭐
- Ordenamiento flexible
- Tarjetas de producto responsive

### 🔧 instalacion.html

- Tipos de calderas
- Proceso de instalación
- Planes de servicio
- Formulario de presupuesto ⭐

### 🛠️ reparacion.html

- Servicios de reparación
- Urgencias 24/7
- Precios transparentes

### 📞 contacto.html

- Formulario de contacto completo ⭐
- Información de la empresa
- Mapa de ubicación
- Datos de contacto

---

## 🔧 Tecnologías Utilizadas

- **HTML5** - Estructura semántica
- **CSS3** - Estilos modernos con Tailwind-inspired classes
- **JavaScript** - Interactividad y filtros
- **FormSubmit** - Servicio de email sin backend
- **Google Fonts** - Tipografía Inter
- **Material Symbols** - Iconos

---

## ⚙️ Requisitos

- Servidor web (Apache, Nginx, etc.)
- No requiere base de datos
- No requiere backend
- Compatible con hosting básico

---

## 📧 Configuración de Email

Los formularios usan **FormSubmit** (gratis, sin límites):

1. Cambia el email en los formularios
2. Sube el sitio al servidor
3. Envía el primer formulario para activar
4. Confirma el email que recibirás

**Detalles**: Lee [`ACTIVAR-FORMSUBMIT.md`](ACTIVAR-FORMSUBMIT.md)

---

## 🎨 Características de Diseño

### Colores

- **Primary**: `#0d7ff2` (azul)
- **Light Background**: `#f5f7f8`
- **Dark Background**: `#101922`

### Fuente

- **Inter** - Limpia y moderna

### Componentes

- Cards con hover effects
- Botones con animaciones
- Gradientes suaves
- Sombras depth-aware
- Dark mode completo

---

## 🔍 Funcionalidades Especiales

### Sistema de Filtros (venta.html)

```javascript
// Filtrado automático por:
- Marca (Junkers, Vaillant, Baxi, Saunier Duval)
- Tipo (Condensación, Bajo NOx, Estanca)
- Potencia (24kW, 30kW, 35kW)

// Ordenamiento por:
- Recomendados
- Precio (menor a mayor / mayor a menor)
- Eficiencia energética
```

### Formularios Inteligentes

```javascript
// Configuración FormSubmit:
- Asuntos personalizados
- Sin captcha (menos fricción)
- Formato tabla limpio
- Validación HTML5
```

---

## 📱 Responsiveness

- ✅ Mobile (< 768px)
- ✅ Tablet (768px - 1024px)
- ✅ Desktop (> 1024px)
- ✅ Large Desktop (> 1440px)

---

## 🚦 Estado de Implementación

| Característica | Estado |
|----------------|--------|
| Footer 2026 | ✅ Completado |
| Filtros en venta.html | ✅ Completado |
| FormSubmit configurado | ✅ Completado |
| Email personalizado | ⏳ Pendiente (ver GUIA-RAPIDA.md) |
| Activación FormSubmit | ⏳ Pendiente (ver GUIA-RAPIDA.md) |

---

## 📞 Soporte

Para dudas o problemas:

1. Revisa la documentación en [`INDICE.md`](INDICE.md)
2. Lee la guía de solución de problemas en [`ACTIVAR-FORMSUBMIT.md`](ACTIVAR-FORMSUBMIT.md)
3. Contacta al desarrollador

---

## 📄 Licencia

© 2026 CalderaExpert Palma. Todos los derechos reservados.

---

## 🙏 Créditos

- **Diseño y Desarrollo**: Implementado con Antigravity AI
- **Servicio de Email**: FormSubmit
- **Iconos**: Google Material Symbols
- **Fuentes**: Google Fonts (Inter)

---

**¿Listo para empezar?** → Lee [`GUIA-RAPIDA.md`](GUIA-RAPIDA.md)
