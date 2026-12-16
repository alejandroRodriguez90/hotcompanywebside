# HOT COMPANY S.A.S. — Sitio Web Corporativo

Sitio web corporativo para **HOT COMPANY S.A.S.** (NIT: `901.188.234-2`, Bogotá D. C., Colombia).  
Dominio de producción: **`https://hotcompany.app`**

---

## 🛠️ Stack Tecnológico

| Tecnología | Rol |
|---|---|
| **Vite 8** + **React 19** + **TypeScript 6** | Base de la aplicación |
| **Tailwind CSS v4** | Estilos atómicos y sistema *Liquid Glass* (`src/styles/tokens.css`) |
| **Motion** (`motion/react`) | Animaciones, coreografías *scroll-triggered* y `prefers-reduced-motion` |
| **Lenis** | Scroll inercial suave |
| **React Router 7** | Enrutamiento SPA |
| **Lucide React** | Iconografía |
| **Unbounded / DM Sans / JetBrains Mono** | Tipografías variables locales (`@fontsource-variable/*`) |

---

## 🚀 Comandos y Clean Build

```bash
npm install          # Instalar dependencias
npm run dev          # Servidor local (http://localhost:5173)
npm run lint         # Linter ESLint
npx tsc --noEmit     # Verificación de tipos TypeScript
npm run build        # Build de producción en dist/ (bundles en dist/assets/ ~1.4 MB)
npm run package      # Empaquetado limpio en zip excluyendo videos pesados (< 10 MB)
```

> **Nota de peso (`dist/`):** Los bundles compilados en `dist/assets/` pesan ~`1.4 MB`; al empaquetar para distribución limpia (`npm run package` o `HotCompany.Webside.zip` sin videos redundantes) el paquete final se mantiene por debajo de `10 MB`, conservando `CLS: 0.00`, LCP bajo (~1.4s–1.5s) y soporte completo para `prefers-reduced-motion`.

---

## 🚦 Rutas Principales

| Ruta | Componente | Descripción |
|---|---|---|
| `/` | `Home.tsx` | Landing corporativa principal |
| `/registro` | `Register.tsx` | Registro conectado a `POST ${VITE_API_BASE_URL}/api/v1/auth/register` |
| `/privacidad` | `Privacy.tsx` | Política de Privacidad |
| `/terminos` | `Terms.tsx` | Términos y Condiciones (canónica, consulta `/api/v1/terms`) |
| `/terminos-y-condiciones` | `<Navigate />` | Redirección 301 a `/terminos` |
| `*` | `NotFound.tsx` | Página 404 |

---

## ✨ Estado Actual de UI y Secciones Clave

- **Navbar (`src/components/layout/Navbar.tsx`)**:
  - Cápsula flotante *glass* adaptativa (`nav-glass-island` / `nav-glass-island--light` según sección clara u oscura).
  - Botón **"Regístrate hoy"** intacto con su estilo y flujo propios.
  - Acceso rápido **"Descargar"** con menú desplegable *glass* coherente en modo claro y oscuro hacia **App Store** (iOS), **Google Play** (Android) y **AppGallery** (Huawei), reutilizando `StoreIcons.tsx`.
- **Sección `#contacto` (`src/components/sections/Contact.tsx`)**:
  - Diseño sobre fondo negro limpio (`#000000`) sin el bloque de "Contacto directo".
  - Coreografía al hacer scroll (`viewport={{ once: true, amount: 'some' }}`): aparece primero **App Store (iOS)** recogiéndose hacia la izquierda, seguido en secuencia por **Google Play** y **AppGallery**; desde abajo emergen **Redes sociales** y **Hablar por WhatsApp**.
  - **Redes sociales**: Contenedores *squircle* (`rounded-[18px]`) en negro *glass* limpio con `hover` suave y resplandor por marca (`Facebook`, `Instagram`, `TikTok`).
  - **WhatsApp**: Tarjeta con acabado *glass* verde sutil (`#25D366`) y enlace directo oficial (`COMPANY_INFO.whatsappUrl`).
  - **Fondo decorativo (`pointer-events-none`, `CLS: 0.00`)**: Logo empresarial (`/brand/logo.webp`) con estética del preloader en trayectoria a **3 bandas tipo billar** (~`11.5s`) y aceleración de giro en cada rebote antes de desvanecerse, con respaldo estático bajo `prefers-reduced-motion`.
- **Registro (`/registro`)**:
  - Contrato JSON (`Content-Type: application/json`) a `POST https://api.hotcompany.app/api/v1/auth/register` con `{ email, username, password, role: "Worker | Hotel" }` (validación de confirmación y términos solo en UI; fallback a WhatsApp si `VITE_API_BASE_URL` está vacía).

---

## 🌐 Despliegue

- **Netlify**: Configurado en `netlify.toml` (`npm run build`, `publish = "dist"`, Node `22`), `public/_redirects` y `public/_headers`.
- **Apache / Hostinger**: Reglas SPA, caché y cabeceras en `public/.htaccess`.
- **Variable de entorno**: `VITE_API_BASE_URL=https://api.hotcompany.app`.
