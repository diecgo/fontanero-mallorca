# 🚀 Guía de Despliegue con Vercel

## ⭐ GitHub + Vercel (Excelente Opción)

**Vercel** es una plataforma moderna y súper rápida para desplegar sitios web.

### Ventajas de Vercel

- ✅ **100% gratis** para proyectos personales
- ✅ **Más rápido** que Netlify en muchos casos
- ✅ **SSL automático** (https://)
- ✅ Dominio personalizado (`fontaneromallorca.es`) incluido
- ✅ Despliegue automático desde GitHub
- ✅ **CDN global** ultra rápido
- ✅ Análisis web incluidos
- ✅ Compatible con FormSubmit
- ✅ Interfaz muy intuitiva

---

## 📦 Pasos para Desplegar en Vercel

### Paso 1: Subir a GitHub

```bash
# 1. Ve al directorio del proyecto
cd /Users/diecgo/Antigravity/Web-Stitch/Calderas-Mallorca

# 2. Inicializar Git (si no está inicializado)
git init

# 3. Añadir todos los archivos
git add .

# 4. Hacer commit
git commit -m "Initial commit - Fontanero Mallorca website"

# 5. Crear repositorio en GitHub
# Ve a https://github.com/new y crea un nuevo repositorio
# Nombre sugerido: fontanero-mallorca

# 6. Conectar con GitHub (reemplaza TU_USUARIO con tu usuario de GitHub)
git remote add origin https://github.com/TU_USUARIO/fontanero-mallorca.git

# 7. Subir a GitHub
git branch -M main
git push -u origin main
```

---

### Paso 2: Desplegar en Vercel

#### Opción A: Desde la Web (⭐ Más Fácil)

1. **Ir a [Vercel](https://vercel.com/)** y crear cuenta con GitHub (gratis)

2. **Clic en "Add New..." → "Project"**

3. **Importar repositorio de GitHub**:
   - Vercel detectará automáticamente tus repositorios
   - Selecciona `fontanero-mallorca`

4. **Configurar el proyecto**:
   - Project Name: `fontanero-mallorca`
   - Framework Preset: **Other** (o dejar en "Other")
   - Root Directory: `./` (dejar por defecto)
   - Build Command: (dejar vacío)
   - Output Directory: (dejar vacío)
   - Install Command: (dejar vacío)

5. **Clic en "Deploy"**

6. **¡Listo!** En 30-60 segundos tu sitio estará en línea:
   - URL: `https://fontanero-mallorca.vercel.app`

---

#### Opción B: Desde la Terminal (Avanzado)

```bash
# 1. Instalar Vercel CLI
npm install -g vercel

# 2. Login en Vercel
vercel login

# 3. Desplegar
vercel

# 4. Seguir las instrucciones en pantalla
```

---

### Paso 3: Configurar Dominio Personalizado

1. **En Vercel**, ir a tu proyecto → **Settings** → **Domains**

2. **Añadir dominio**:
   - Escribir: `fontaneromallorca.es`
   - También añadir: `www.fontaneromallorca.es`

3. **Configurar DNS** en tu proveedor de dominio:

   Vercel te dará los registros DNS que necesitas:

   **Opción A - A Records (Recomendado):**

   ```
   Tipo: A
   Nombre: @
   Valor: 76.76.21.21
   
   Tipo: A  
   Nombre: www
   Valor: 76.76.21.21
   ```

   **Opción B - CNAME Records:**

   ```
   Tipo: CNAME
   Nombre: www
   Valor: cname.vercel-dns.com
   ```

4. **Esperar 24-48h** para propagación DNS (normalmente es más rápido, ~1 hora)

5. **¡Listo!** Tu sitio estará en `https://fontaneromallorca.es`

---

## 🎨 Panel de Control - Opciones para Vercel

### Opción 1: Tina CMS (⭐ Recomendado para Vercel)

**TinaCMS** está hecho específicamente para trabajar con Vercel.

#### Características

- ✅ Edición **visual en tiempo real**
- ✅ Preview de cambios antes de publicar
- ✅ Interfaz moderna y bonita
- ✅ Gratis para 1-2 usuarios
- ✅ Git-based (guarda en GitHub)
- ✅ Compatible con Vercel

#### Lo que podrías editar

- 📝 Textos
- 🖼️ Imágenes
- 💰 Productos y precios
- 🛠️ Servicios
- 📞 Datos de contacto

**Configuración**: ~2 horas de trabajo

---

### Opción 2: Decap CMS (antes Netlify CMS)

Funciona en **cualquier plataforma**, incluyendo Vercel.

#### Características

- ✅ Open source y gratis
- ✅ Interfaz simple
- ✅ Compatible con GitHub
- ✅ Widget personalizable
- ✅ No requiere backend

**Configuración**: ~1 hora de trabajo

---

### Opción 3: Sanity (CMS Headless Potente)

CMS profesional con muchas características.

#### Características

- ✅ Gratis hasta 3 usuarios
- ✅ API GraphQL
- ✅ Muy potente y flexible
- ✅ Studio personalizable
- ⚠️ Más complejo de configurar

**Configuración**: ~4-6 horas de trabajo

---

### Opción 4: Sin CMS (Solo GitHub)

La opción más simple:

- Editas archivos directamente en GitHub
- Vercel redespliega automáticamente
- No requiere configuración adicional

---

## 📊 Comparativa: Vercel vs Netlify

| Característica | Vercel | Netlify |
|----------------|---------|----------|
| **Velocidad** | ⚡⚡⚡ Muy rápido | ⚡⚡ Rápido |
| **Gratis** | ✅ Sí | ✅ Sí |
| **Dominio custom** | ✅ Incluido | ✅ Incluido |
| **SSL** | ✅ Automático | ✅ Automático |
| **Analytics** | ✅ Incluido | ⚠️ De pago |
| **CMS nativo** | ❌ No | ✅ Netlify CMS |
| **Interfaz** | ⭐⭐⭐⭐⭐ | ⭐⭐⭐⭐ |
| **Popularidad** | ⬆️ Creciendo | 📈 Popular |

**Conclusión**: Ambos son excelentes. Vercel es un poco más moderno y rápido.

---

## 🎯 Mi Recomendación

### Para tu proyecto: **GitHub + Vercel + Tina CMS**

**Porque:**

1. Vercel es **súper rápido**
2. Tina CMS tiene **edición visual en tiempo real**
3. Todo **100% gratis**
4. Perfecto para sitios estáticos
5. Excelente experiencia de usuario

---

## 📝 Workflow Completo

```
1. Subes código a GitHub
   ↓
2. Conectas GitHub con Vercel
   ↓
3. Vercel despliega automáticamente
   ↓
4. Configuras Tina CMS (opcional)
   ↓
5. Editor entra a /admin y edita con interfaz visual
   ↓
6. Cambios se guardan en GitHub
   ↓
7. Vercel redespliega automáticamente
   ↓
8. Sitio actualizado en 30 segundos
```

---

## 🚀 Próximos Pasos

### Opción A: Solo Vercel (Rápido - 30 min)

1. ✅ Subir código a GitHub
2. ✅ Conectar con Vercel
3. ✅ Configurar dominio
4. ✅ ¡Listo!

### Opción B: Vercel + CMS (Completo - 2-3 horas)

1. ✅ Subir código a GitHub
2. ✅ Conectar con Vercel
3. ✅ Configurar Tina CMS o Decap CMS
4. ✅ Configurar dominio
5. ✅ ¡Panel de control listo!

---

## 💡 Consejos

- **Primero** despliega en Vercel sin CMS para verificar que todo funciona
- **Luego** añade el CMS si lo necesitas
- Vercel es **gratis** para siempre en proyectos personales
- El despliegue es **automático** cada vez que haces push a GitHub

---

## 🆘 ¿Necesitas Ayuda?

¿Quieres que te ayude a:

- ✅ Subir el código a GitHub
- ✅ Configurar Vercel
- ✅ Instalar Tina CMS
- ✅ Configurar el dominio

---

**¿Empezamos con GitHub?** Es el primer paso para ambas opciones (Vercel o Netlify) 😊
