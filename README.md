# Landing Page - Figura Wutan Clan

Landing page moderna y responsive para vender tu figura de Wutan Clan.

## 🚀 Características

- ✅ Diseño moderno y atractivo
- ✅ Totalmente responsive (se adapta a móviles, tablets y desktop)
- ✅ Muestra foto del producto
- ✅ Muestra precio destacado
- ✅ Muestra descripción del producto
- ✅ Lista de características
- ✅ Botón de contacto
- ✅ Fácil de personalizar

## 📝 Cómo personalizar

### 1. Cambiar la imagen del producto

Tienes dos opciones:

**Opción A:** Editar en `script.js` (línea 4):
```javascript
imageUrl: 'URL_DE_TU_IMAGEN_AQUI',
```

**Opción B:** Editar directamente en `index.html` (línea 18):
```html
<img src="URL_DE_TU_IMAGEN_AQUI" ...>
```

### 2. Cambiar el precio

Edita en `script.js` (línea 2):
```javascript
price: '$99.99', // Cambia el precio aquí
```

### 3. Cambiar la descripción

Edita en `script.js` (línea 3):
```javascript
description: 'Tu descripción aquí...',
```

### 4. Configurar información de contacto

Edita en `script.js` (líneas 6-9):
```javascript
contactInfo: {
    method: 'whatsapp', // 'whatsapp', 'email', o 'phone'
    value: '+1234567890' // Tu número, email o teléfono
}
```

## 🌐 Cómo compartir

1. Sube los archivos a un servicio de hosting (GitHub Pages, Netlify, Vercel, etc.)
2. O abre `index.html` directamente en tu navegador
3. Comparte la URL con tus clientes

## 📱 Compatibilidad

- ✅ Chrome, Firefox, Safari, Edge
- ✅ Móviles iOS y Android
- ✅ Tablets
- ✅ Desktop

## 🎨 Personalización avanzada

Puedes modificar los colores y estilos en `styles.css`:
- Colores del gradiente: líneas 8, 20, 48, 108
- Tamaños de fuente: ajusta según tus preferencias
- Espaciados: modifica los valores de `padding` y `margin`

