# Configuración de Formularios para Recibir Emails

Este documento explica las diferentes opciones para configurar los formularios de tu sitio web para que funcionen y recibas las peticiones por email.

## 📧 Opciones para Envío de Formularios

### Opción 1: FormSubmit (Recomendado - Gratis y Sencillo)

**FormSubmit** es un servicio gratuito que no requiere backend ni registro previo.

#### Cómo configurarlo

1. Cambia el atributo `action` del formulario a:

   ```html
   <form action="https://formsubmit.co/tu-email@ejemplo.com" method="POST">
   ```

2. Asegúrate que los inputs tengan el atributo `name`:

   ```html
   <input type="text" name="nombre" required />
   <input type="email" name="email" required />
   <input type="tel" name="telefono" required />
   <textarea name="mensaje"></textarea>
   ```

3. **Configuración adicional** (opcional pero recomendado):

   ```html
   <form action="https://formsubmit.co/tu-email@ejemplo.com" method="POST">
       <!-- Redireccionar después del envío -->
       <input type="hidden" name="_next" value="https://tudominio.com/gracias.html">
       
       <!-- Personalizar el asunto del email -->
       <input type="hidden" name="_subject" value="Nueva solicitud desde la web">
       
       <!-- Desactivar captcha (opcional) -->
       <input type="hidden" name="_captcha" value="false">
       
       <!-- Tus campos del formulario -->
       <input type="text" name="nombre" required />
       <input type="email" name="email" required />
       <input type="tel" name="telefono" required />
       <textarea name="mensaje"></textarea>
       
       <button type="submit">Enviar</button>
   </form>
   ```

4. **Primer envío**: La primera vez que alguien envía el formulario, recibirás un email de confirmación. Haz clic en el enlace para activar el servicio.

#### Ventajas

✅ Completamente gratis
✅ No requiere registro
✅ No requiere código backend
✅ Protección anti-spam incluida
✅ Confirmación de envío automática

---

### Opción 2: Formspree (Gratis hasta 50 envíos/mes)

**Formspree** es similar a FormSubmit pero con más funcionalidades.

#### Cómo configurarlo

1. Regístrate en <https://formspree.io>
2. Crea un nuevo formulario y obtén tu endpoint único
3. Cambia tu formulario a:

   ```html
   <form action="https://formspree.io/f/TU_FORM_ID" method="POST">
       <input type="text" name="nombre" required />
       <input type="email" name="email" required />
       <input type="tel" name="telefono" required />
       <textarea name="mensaje"></textarea>
       <button type="submit">Enviar</button>
   </form>
   ```

#### Ventajas

✅ Panel de control para ver submissions
✅ Protección anti-spam avanzada
✅ Exportación de datos
✅ Integraciones con otras herramientas

---

### Opción 3: Google Forms (Gratis e Ilimitado)

Usa Google Forms como backend y embebe el formulario o redirige a él.

#### Cómo configurarlo

1. Crea un formulario en Google Forms
2. Obtén el link del formulario
3. En tu HTML, redirige al formulario o usa un iframe:

   ```html
   <a href="TU_LINK_DE_GOOGLE_FORMS" class="btn-primary">
       Solicitar Presupuesto
   </a>
   ```

#### Ventajas

✅ Completamente gratis e ilimitado
✅ Almacena respuestas en Google Sheets
✅ Notificaciones por email
✅ Fácil de configurar

---

### Opción 4: Netlify Forms (Si usas Netlify)

Si alojas tu sitio en Netlify, tienen formularios integrados.

#### Cómo configurarlo

1. Añade `data-netlify="true"` a tu formulario:

   ```html
   <form name="contacto" method="POST" data-netlify="true">
       <input type="text" name="nombre" required />
       <input type="email" name="email" required />
       <input type="tel" name="telefono" required />
       <textarea name="mensaje"></textarea>
       <button type="submit">Enviar</button>
   </form>
   ```

#### Ventajas

✅ Gratis hasta 100 submissions/mes
✅ Protección anti-spam incluida
✅ Panel de control en Netlify

---

### Opción 5: Crear tu Propio Backend (Avanzado)

Si tienes conocimientos de programación, puedes crear tu propio backend.

#### Ejemplo con PHP

```php
<?php
if ($_SERVER["REQUEST_METHOD"] == "POST") {
    $nombre = $_POST['nombre'];
    $email = $_POST['email'];
    $telefono = $_POST['telefono'];
    $mensaje = $_POST['mensaje'];
    
    $to = "tu-email@ejemplo.com";
    $subject = "Nueva solicitud desde la web";
    $body = "Nombre: $nombre\nEmail: $email\nTeléfono: $telefono\nMensaje: $mensaje";
    $headers = "From: $email";
    
    if (mail($to, $subject, $body, $headers)) {
        echo "Gracias por tu mensaje. Te contactaremos pronto.";
    } else {
        echo "Error al enviar el mensaje.";
    }
}
?>
```

---

## 🚀 Recomendación para tu Proyecto

Para **CalderaExpert Palma**, te recomiendo usar **FormSubmit** porque:

1. Es completamente gratis sin límites
2. No requiere ningún código backend
3. Funciona inmediatamente sin registro previo
4. Incluye protección anti-spam
5. Puedes personalizar la página de confirmación

### Implementación Rápida

Para implementar FormSubmit en tus formularios actuales:

1. Reemplaza el `onsubmit` actual por un `action` y `method`:

**Antes:**

```html
<form onsubmit="event.preventDefault(); alert('Gracias...'); this.reset();">
```

**Después:**

```html
<form action="https://formsubmit.co/info@calderaexpertpalma.com" method="POST">
    <input type="hidden" name="_next" value="https://tudominio.com/gracias.html">
    <input type="hidden" name="_subject" value="Nueva solicitud de presupuesto">
    <input type="hidden" name="_captcha" value="false">
```

1. Asegúrate que todos los campos tengan el atributo `name`:

```html
<input type="text" name="nombre" placeholder="Tu nombre" required />
<input type="tel" name="telefono" placeholder="Teléfono móvil" required />
<input type="email" name="email" placeholder="Email" required />
<select name="tipo_vivienda">
    <option>Piso / Apartamento</option>
    <option>Casa Unifamiliar</option>
</select>
<textarea name="detalles" placeholder="Detalles adicionales"></textarea>
```

1. Cambia el botón para usar `type="submit"` (ya lo tienes correcto).

---

## 📝 Notas Importantes

- **Primer envío**: Con FormSubmit, el primer envío requiere confirmación por email
- **Spam**: Todos los servicios incluyen algún tipo de protección anti-spam
- **Privacidad**: Asegúrate de tener una política de privacidad en tu sitio
- **Testing**: Prueba el formulario antes de ponerlo en producción

---

## 🆘 Soporte

Si necesitas ayuda implementando cualquiera de estas soluciones, avísame y te ayudo con el código específico para tu caso.
