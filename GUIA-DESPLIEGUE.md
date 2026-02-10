# 🚀 Guía de Despliegue y Panel de Control

## 📦 Opción 1: GitHub + Netlify (⭐ Recomendado - Gratis y Fácil)

Esta es la **mejor opción** para tu caso:

- ✅ Completamente **gratis**
- ✅ Dominio personalizado (fontaneromallorca.es) incluido
- ✅ SSL/HTTPS automático
- ✅ Despliegue automático al hacer cambios
- ✅ Compatible con FormSubmit
- ✅ **Panel de control CMS incluido** (Netlify CMS)

---

## 🎯 Pasos para Subir a GitHub + Netlify

### Paso 1: Subir a GitHub

```bash
# 1. Ve al directorio del proyecto
cd /Users/diecgo/Antigravity/Web-Stitch/Calderas-Mallorca

# 2. Inicializar Git (si no está inicializado)
git init

# 3. Añadir todos los archivos
git add .

# 4. Hacer commit
git commit -m "Initial commit - Calderas Mallorca website"

# 5. Crear repositorio en GitHub
# Ve a https://github.com/new y crea un nuevo repositorio
# Nombre sugerido: calderas-mallorca o fontanero-mallorca

# 6. Conectar con GitHub (reemplaza con tu URL)
git remote add origin https://github.com/TU_USUARIO/calderas-mallorca.git

# 7. Subir a GitHub
git branch -M main
git push -u origin main
```

### Paso 2: Conectar con Netlify

1. **Ir a [Netlify](https://www.netlify.com/)** y crear cuenta (gratis)

2. **Clic en "Add new site" → "Import an existing project"**

3. **Conectar con GitHub** y seleccionar tu repositorio `calderas-mallorca`

4. **Configuración del build**:
   - Build command: (dejar vacío)
   - Publish directory: `.` (punto)
   - Clic en "Deploy site"

5. **Configurar dominio personalizado**:
   - En Netlify, ir a "Domain settings"
   - Clic en "Add custom domain"
   - Añadir `fontaneromallorca.es`
   - Netlify te dará los nameservers para configurar en tu proveedor de dominio

6. **¡Listo!** Tu sitio estará en:
   - URL temporal: `https://tu-sitio.netlify.app`
   - Dominio final: `https://fontaneromallorca.es`

---

## 🎨 Panel de Control - 3 Opciones

### Opción A: Netlify CMS (⭐ Recomendado - Gratis)

**Panel de administración integrado** para editar contenido sin tocar código.

#### Características

- ✅ Completamente gratis
- ✅ Interfaz visual para editar
- ✅ Control de versiones automático
- ✅ Autenticación incluida
- ✅ Fácil de configurar

#### Lo que podrías editar

- ✅ Textos de la página
- ✅ Imágenes
- ✅ Productos del catálogo
- ✅ Testimonios
- ✅ Precios
- ✅ Información de contacto

#### Configuración

Necesitarías:

1. Crear carpeta `/admin` con archivos de configuración
2. Definir qué contenido es editable
3. Acceder a `fontaneromallorca.es/admin`

**¿Quieres que te ayude a configurarlo?** Es relativamente sencillo y muy potente.

---

### Opción B: Decap CMS (antes Netlify CMS v2)

Igual que Netlify CMS pero con más características modernas.

#### Ventajas adicionales

- ✅ Más tipos de campos
- ✅ Mejor interfaz
- ✅ Widgets personalizados
- ✅ Relaciones entre contenidos

---

### Opción C: Panel Personalizado (Avanzado)

Crear un **panel de administración a medida** con:

- Backend: Node.js / Firebase / Supabase
- Frontend admin: React / Vue
- Base de datos: MySQL / PostgreSQL / Firebase

#### Características

- ✅ Control total sobre funcionalidades
- ✅ Diseño personalizado
- ✅ Cualquier tipo de edición
- ⚠️ Requiere más desarrollo
- ⚠️ Costes de hosting backend

---

## 📊 Comparativa Rápida

| Característica | Netlify CMS | Panel Custom | Solo GitHub |
|----------------|-------------|--------------|-------------|
| **Coste** | Gratis | Variable | Gratis |
| **Facilidad** | Fácil | Complejo | Muy fácil |
| **Edición visual** | ✅ Sí | ✅ Sí | ❌ No |
| **Sin código** | ✅ Sí | ✅ Sí | ❌ No |
| **Tiempo setup** | 1-2 horas | Semanas | 10 minutos |
| **Mantenimiento** | Bajo | Alto | Muy bajo |

---

## 🎯 Mi Recomendación

Para tu caso específico, te recomiendo:

### **GitHub + Netlify + Netlify CMS**

**Porque:**

1. Es **100% gratis**
2. Muy **fácil de usar**
3. Tu cliente puede **editar sin programar**
4. **Despliegue automático** al guardar cambios
5. **SSL y dominio** incluidos
6. Compatible con **FormSubmit**

### Workflow resultante

```
1. Editor web entra a fontaneromallorca.es/admin
2. Hace login (con GitHub o Netlify Identity)
3. Edita contenido con interfaz visual
4. Guarda cambios
5. Netlify detecta cambios y redespliega automáticamente
6. ¡Cambios en vivo en 1-2 minutos!
```

---

## 📝 Próximos Pasos

### Si quieres ir con Netlify + CMS

1. **Ahora**: Subir el código a GitHub ✅
2. **Luego**: Conectar GitHub con Netlify ✅
3. **Después**: Configurar Netlify CMS (te ayudo con esto)
4. **Finalmente**: Configurar dominio fontaneromallorca.es

### Si prefieres solo GitHub + Netlify (sin CMS)

1. **Ahora**: Subir el código a GitHub ✅
2. **Luego**: Conectar GitHub con Netlify ✅
3. **Listo**: Editar código directamente en GitHub cuando necesites cambios

---

## 🆘 ¿Qué Opción Prefieres?

**Opción 1** (⭐ Recomendada): GitHub + Netlify + **Panel CMS**

- Te ayudo a configurarlo todo
- ~2 horas de trabajo
- Interfaz visual para editar

**Opción 2**: GitHub + Netlify (sin panel)

- Más rápido de configurar
- ~30 minutos
- Editas modificando archivos

**Opción 3**: Hosting tradicional (cPanel, FTP)

- Subes archivos por FTP
- Sin control de versiones
- Más manual

---

## 💡 Consejo

Si no tienes experiencia con Git/GitHub, puedo crear un video o guía paso a paso con capturas de pantalla para que sea súper fácil de seguir.

---

¿Qué opción te interesa más? ¿Te ayudo a configurar GitHub + Netlify + CMS? 😊
