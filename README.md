# Salas JR Shop — Web oficial

Sitio web de la tienda de ropa **Salas JR Shop**, con diseño negro, blanco y dorado y logo con corona.

## Estructura

```
SalasJRShopWeb/
├── index.html          → Página principal
├── styles.css          → Diseño (negro, blanco y dorado)
├── script.js           → Catálogo, filtros y pedidos por WhatsApp
├── assets/
│   ├── logo.png        → Logo principal (corona + SJR STORE)
│   ├── logo-mark.png   → Corona dorada (ícono del encabezado)
│   └── favicon.png     → Ícono del navegador
└── .vscode/            → Configuración para Visual Studio Code
```

## 🎨 Logo

El logo es el diseño graffiti del dueño: **corona dorada**, **SJR en blanco con
alas doradas** y **STORE blanco con contorno dorado**, adaptado a fondo
transparente:

- `assets/logo.png` → logo completo (encabezado, portada y pie).
- `assets/logo-mark.png` → corona (ícono).
- `assets/favicon.png` → ícono del navegador.

Para cambiarlo, reemplaza esos tres archivos manteniendo los nombres.

## ⚠️ Paso 1: pon tu número de WhatsApp

Abre `script.js` y cambia esta línea (está al inicio del archivo):

```js
whatsapp: "584140000000", // <-- REEMPLAZA por tu número real
```

Formato: **código de país + número, sin `+` y sin espacios**.

- Venezuela: `584141234567`
- Perú: `51987654321`
- Colombia: `573001234567`

## Paso 2: abrir en VS Code

El proyecto ya viene configurado. Solo abre la carpeta en VS Code:

```bash
code "C:\Users\yonaiker salas\Documents\Proyecto predeterminado\SalasJRShopWeb"
```

Instala las extensiones recomendadas (VS Code te las mostrará):

- **Live Server** (para ver los cambios en vivo)
- **Prettier** (formato automático)

Luego, clic derecho sobre `index.html` → **Open with Live Server**.

## Paso 3: editar el catálogo

Los productos están en `script.js`, en el arreglo `PRODUCTS`:

```js
{
  id: "camisa-casual",
  name: "Camisa casual",
  price: 15,
  category: "Camisas",
  description: "Algodón suave, tallas S a XL.",
  sizes: ["S", "M", "L", "XL"],
  icon: "camisa",
}
```

Puedes cambiar nombre, precio, descripción, tallas o agregar más productos
(copiando un bloque y cambiando el `id`).

## Paso 4: publicar gratis

- **Netlify**: arrastra la carpeta `SalasJRShopWeb` a https://app.netlify.com/drop
- **Vercel**: importa el repositorio desde https://vercel.com
- **GitHub Pages**: sube el proyecto y activa Pages en la rama `main`

## Datos de la tienda

- **Horario:** Lunes a sábado · 9:00 a 19:00
- **Ubicación:** Av. Principal, Local 12
- **Pagos:** Efectivo, transferencia, pago móvil y tarjeta
- **Envíos:** Delivery en la ciudad y envíos nacionales
- **Cambios:** Dentro de los 7 días, con etiqueta y sin uso
