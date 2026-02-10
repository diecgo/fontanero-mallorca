# 🎯 Guía Rápida - 3 Pasos para Activar los Formularios

## Solo necesitas 3 pasos simples para que todo funcione

---

## 📍 PASO 1: Cambiar el Email (2 minutos)

### Opción A - Buscar y Reemplazar en tu Editor

Abre cada archivo y busca/reemplaza:

**Archivos a editar:**

1. `index.html`
2. `instalacion.html`  
3. `contacto.html`

**Buscar:**

```
info@calderaexpertpalma.com
```

**Reemplazar por:**

```
tu-email-real@ejemplo.com
```

### Opción B - Usar Terminal (Automático)

```bash
# Ir al directorio del proyecto
cd /Users/diecgo/Antigravity/Web-Stitch/Calderas-Mallorca

# Reemplazar (cambia TU_EMAIL por tu email real)
sed -i '' 's/info@calderaexpertpalma.com/TU_EMAIL@ejemplo.com/g' index.html
sed -i '' 's/info@calderaexpertpalma.com/TU_EMAIL@ejemplo.com/g' instalacion.html
sed -i '' 's/info@calderaexpertpalma.com/TU_EMAIL@ejemplo.com/g' contacto.html
```

---

## 📍 PASO 2: Subir al Servidor (5 minutos)

Sube todo el proyecto a tu hosting/servidor web usando:

- FTP (FileZilla, Cyberduck, etc.)
- cPanel File Manager
- Git deploy
- O el método que uses normalmente

**Importante**: Los formularios NO funcionan si abres el HTML localmente (con `file://`). Deben estar en un servidor web.

---

## 📍 PASO 3: Activar FormSubmit (2 minutos)

1. **Abre tu sitio web** en el navegador
   - Ejemplo: `https://tudominio.com/index.html`

2. **Completa cualquier formulario** - por ejemplo el de la página principal
   - Nombre: Tu nombre
   - Teléfono: Tu teléfono
   - Servicio: Cualquiera

3. **Haz clic en "Enviar"**

4. **Revisa tu email** (mira también en SPAM)
   - Verás un email de `noreply@formsubmit.co`
   - Asunto: "Please Confirm Email Address"

5. **Haz clic en el enlace** de confirmación dentro del email

6. **🎉 ¡Listo!** Ya está activado

---

## ✅ Verificar que Funciona

Después de confirmar el email:

1. Vuelve a tu sitio web
2. Completa el formulario de nuevo
3. Envíalo
4. **Ahora SÍ deberías recibir** un email con los datos del formulario

El email se verá así:

```
De: FormSubmit <noreply@formsubmit.co>
Para: tu-email@ejemplo.com
Asunto: Nueva solicitud de presupuesto desde la web

nombre: Juan Pérez
telefono: 600 123 456
servicio: Nueva Instalación
```

---

## 🎨 Probar los Filtros (BONUS)

Los filtros ya funcionan sin configuración adicional:

1. Abre `venta.html`
2. Prueba a marcar diferentes marcas
3. Selecciona un tipo de caldera
4. Cambia el orden con el selector
5. ¡Observa la magia! ✨

---

## ❌ Problemas Comunes

### No recibo el email de confirmación

- ✅ Revisa SPAM
- ✅ Verifica que el email en los archivos HTML sea correcto
- ✅ Espera 5-10 minutos (a veces tarda un poco)

### El formulario no se envía

- ✅ Verifica que el sitio esté en un servidor (no local)
- ✅ Abre la consola del navegador (F12) y busca errores
- ✅ Completa todos los campos obligatorios

### Los filtros no funcionan

- ✅ Verifica que `js/filters.js` esté en la carpeta correcta
- ✅ Abre la consola del navegador (F12) y busca errores

---

## 📚 Documentos de Referencia

Si necesitas más detalles, lee estos archivos:

- `ACTIVAR-FORMSUBMIT.md` - Guía completa de FormSubmit
- `CONFIGURACION-FORMULARIOS.md` - Opciones alternativas a FormSubmit
- `RESUMEN-FINAL.md` - Resumen de todo lo implementado

---

## 🚀 ¡Ya Estás Listo

Siguiendo estos 3 pasos simples, tu sitio web estará completamente funcional:

- ✅ Formularios recibiendo emails
- ✅ Filtros funcionando en la página de ventas
- ✅ Footer con el año correcto (2026)

**Tiempo total estimado**: 10 minutos

---

**¿Tienes dudas?** Revisa los documentos de referencia o pregúntame lo que necesites.
