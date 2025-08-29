# BBVA Mobile (React Clone)

Clon de interfaz móvil de **BBVA** desarrollado con **React + Vite + TypeScript** y **Tailwind CSS v4**. Emula el flujo de inicio de sesión y gestión de tarjetas, respetando estilo, componentes y jerarquías de las pantallas de referencia.

---

## ✨ Características

* **Splash** con marca y barra de progreso → transición automática a *Iniciar sesión*.
* **Pantalla de bienvenida** (usuario preseleccionado) con botón **Iniciar sesión** y accesos rápidos.
* **Login** con único campo de **Clave**, botón mostrar/ocultar y enlace de ayuda.
* **Loading** de 3 segundos tras enviar la clave.
* **Dashboard de tarjetas** con lista de Visa/Mastercard (totales ARS/USD, últimos 4 dígitos).
* **Detalle de tarjeta**: consumos, disponible, límite total y acciones.
* **Pagar tarjeta**: opciones *En pesos / En dólares / En pesos y dólares* +
  **Card de sugerencia de préstamo renovador** (gradiente azul + CTA) si el usuario suele pagar el mínimo.
* Diseño responsivo encajonado en un **lienzo 390×844** para simular el móvil.

---

## 🧰 Stack

* **React 18** + **TypeScript**
* **Vite** (dev server & build)
* **Tailwind CSS v4** (utilidades y layout)

---

## ✅ Requisitos

* **Node.js 18+** (recomendado 18 o 20)
* **npm 9+** (o pnpm/yarn si preferís)

Comprobá versiones:

```bash
node -v
npm -v
```

---

## 🚀 Instalación y ejecución

> Asumiendo que ya clonaste el repo o descargaste los archivos.

1. **Instalar dependencias**

   ```bash
   npm i
   ```

2. **(Tailwind v4) Plugin de PostCSS**

   ```bash
   npm i -D @tailwindcss/postcss
   ```

3. **Configurar PostCSS** (raíz del proyecto: `postcss.config.js`)

   ```js
   export default {
     plugins: {
       "@tailwindcss/postcss": {},
     },
   };
   ```

4. **CSS global** (por ejemplo `src/index.css`):

   ```css
   @import "tailwindcss";
   ```

   > *En Tailwind v4 ya no se usa `@tailwind base/components/utilities`.*

5. **Levantar el proyecto**

   ```bash
   npm run dev
   ```

   Abrí la URL que te muestre Vite (típicamente `http://localhost:5173`).

6. **Build de producción** (opcional)

   ```bash
   npm run build
   npm run preview
   ```

---

## 📁 Estructura sugerida

```
├─ public/
├─ src/
│  ├─ App.tsx           # UI y flujo de pantallas
│  ├─ main.tsx          # bootstrap React
│  ├─ index.css         # Tailwind v4 (@import "tailwindcss")
│  └─ assets/           # (opcional) íconos/imagenes
├─ index.html
├─ package.json
├─ postcss.config.js    # configuración de PostCSS para Tailwind v4
└─ vite.config.ts
```

---

## 🧭 Flujo de pantallas

El enrutado se maneja con **estado interno** (simple y sin dependencias):

* `splash` → `welcome` → `login` → `loading` (3s) → `dashboard` → `card` → `pay`

> Si preferís URL reales, podés reemplazar por **react-router** sin tocar la UI.

---

## 🔧 Configuración y personalización

### Tarjetas y montos

En `App.tsx` modificá el arreglo `cards`:

```ts
const cards = [
  { id: "visa", brand: "Visa Signature", last4: "4133", totalArs: 0, totalUsd: 0 },
  { id: "mc",   brand: "Mastercard Black", last4: "6544", totalArs: 133_924.75, totalUsd: 11.32 },
];
```

Otros datos (disponible, límite, fechas de cierre/vto) están en los componentes **CardDetail** y **PayCard**.

### Sugerencia de préstamo

El componente `LoanSuggestionCard` se muestra en **PayCard** debajo de “Importe a pagar”. Podés editar el texto/CTA o ocultarlo según reglas propias.

### Colores y tema

La paleta está centralizada en la constante `COLORS` dentro de `App.tsx`.

---

## 🧪 Scripts disponibles

```json
{
  "scripts": {
    "dev": "vite",
    "build": "vite build",
    "preview": "vite preview"
  }
}
```

---

## 🩹 Troubleshooting

* **\[postcss] Trying to use `tailwindcss` directly as a PostCSS plugin**

  * Estás en Tailwind v4. Instalá el plugin y usa la nueva sintaxis:

    ```bash
    npm i -D @tailwindcss/postcss
    ```

    `postcss.config.js`:

    ```js
    export default { plugins: { "@tailwindcss/postcss": {} } }
    ```

    `src/index.css`:

    ```css
    @import "tailwindcss";
    ```
* **`npx tailwindcss init -p` no funciona**

  * No es necesario en v4. Si querés un `tailwind.config.js` para extender tema, crealo manualmente.
* **`git push -u origin main` → "src refspec main does not match any"**

  * Hacé el primer commit y renombrá la rama:

    ```bash
    git add . && git commit -m "init"
    git branch -M main
    git push -u origin main
    ```

---

## 📜 Licencia

Uso interno/demostración. Ajustá la licencia según tus necesidades.

---

## 🤝 Contribuir

PRs y mejoras son bienvenidos. Abrí un issue con capturas si hay alguna divergencia visual respecto a las pantallas objetivo.
