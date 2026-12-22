# Estrellas sobre Hielo

Sitio web del espectáculo de patinaje artístico *Estrellas sobre Hielo*, con cartelera y flujo de compra de entradas.

## Funcionalidades

- Portada y galería del espectáculo
- Selección de ciudad, función, sector y cantidad de entradas para adultos y niños
- Envío de la compra a una API, que entrega el enlace de la pasarela de pago
- Registro, inicio de sesión y perfil con las entradas del usuario

> **Estado:** las cuentas de usuario son de demostración y se guardan solo en el navegador. La cartelera y la compra requieren la API, que no está incluida en este repositorio.

## Tecnologías

Next.js 16 · React 19 · TypeScript · Tailwind CSS 4 · Axios · Lucide

## Instalación

```bash
npm install
npm run dev
```

El sitio queda disponible en http://localhost:3000.

## Conexión con la API

La dirección se define en `API_URL`, dentro de `app/servicios/api.ts`. Por defecto apunta a `http://127.0.0.1:8000/api`.

| Método | Ruta | Uso |
|---|---|---|
| `GET` | `/funciones-cartelera` | Funciones, sectores, precios y cupos |
| `POST` | `/compras` | Crear una compra |

## Estructura

```
app/
├── componentes/   # Portada, galería, compra, sesión y perfil
├── contexto/      # Estado de la sesión
├── servicios/     # Cliente de la API
└── page.tsx
```

---

Desarrollado por [Proscom](https://www.proscom.cl).
