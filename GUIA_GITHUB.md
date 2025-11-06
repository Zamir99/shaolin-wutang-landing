# 🚀 Guía Paso a Paso: Subir tu Proyecto a GitHub

## Paso 1: Crear el Repositorio en GitHub

1. **Ve a https://github.com**
2. **Inicia sesión** con tu cuenta:
   - Email: zamiracosta99@gmail.com
   - Contraseña: (tu contraseña)
3. **Haz clic en el botón "+"** (arriba a la derecha)
4. **Selecciona "New repository"**
5. **Llena el formulario:**
   - **Repository name:** `shaolin-wutang-landing` (o el nombre que prefieras)
   - **Description:** "Landing page para figura Shaolin Wu-Tang"
   - **Marca como "Public"** (para que GitHub Pages funcione gratis)
   - **NO marques** "Add a README file"
   - **NO marques** "Add .gitignore"
   - **NO marques** "Choose a license"
6. **Haz clic en "Create repository"**

---

## Paso 2: Abrir Terminal en tu Carpeta del Proyecto

1. **Abre tu carpeta** "landing page" en el explorador de archivos
2. **Abre PowerShell o Terminal** en esa carpeta:
   - Presiona `Shift + Click derecho` en la carpeta
   - Selecciona "Abrir en PowerShell" o "Abrir en Terminal"
   - O escribe `cmd` en la barra de direcciones y presiona Enter

---

## Paso 3: Inicializar Git y Subir los Archivos

**Copia y pega estos comandos UNO POR UNO en tu terminal:**

```bash
# 1. Inicializar Git
git init

# 2. Agregar todos los archivos
git add .

# 3. Hacer el primer commit
git commit -m "Primera versión de la landing page Shaolin Wu-Tang"

# 4. Conectar con tu repositorio de GitHub
git branch -M main
git remote add origin https://github.com/zamiracosta99/shaolin-wutang-landing.git

# 5. Subir los archivos
git push -u origin main
```

**Nota:** En el paso 5, GitHub te pedirá que inicies sesión. Usa tu email y contraseña.

---

## Paso 4: Activar GitHub Pages

1. **Ve a tu repositorio en GitHub** (después de subir los archivos)
2. **Haz clic en "Settings"** (arriba en el menú)
3. **En el menú lateral, busca "Pages"**
4. **En "Source", selecciona "main" branch**
5. **Haz clic en "Save"**
6. **Espera 1-2 minutos**
7. **Tu página estará en:**
   ```
   https://zamiracosta99.github.io/shaolin-wutang-landing/
   ```

---

## ✅ ¡Listo!

Tu landing page estará publicada y podrás compartir la URL con tus clientes.

---

## 🔄 Si Necesitas Actualizar la Página

Cada vez que hagas cambios, usa estos comandos:

```bash
git add .
git commit -m "Descripción de los cambios"
git push
```

La página se actualizará automáticamente en unos minutos.

---

## ❓ Problemas Comunes

**Si te pide autenticación:**
- GitHub ahora requiere un "Personal Access Token" en lugar de contraseña
- Ve a: GitHub > Settings > Developer settings > Personal access tokens > Tokens (classic)
- Genera un nuevo token y úsalo como contraseña

**Si hay errores:**
- Asegúrate de estar en la carpeta correcta
- Verifica que todos los archivos estén en la carpeta
- Revisa que el nombre del repositorio sea correcto

