# Motos Angular

Web de catálogo de motos hecha con **Angular 21** como práctica del curso de Cedavilu Web Academy. Tiene navegación entre páginas, un servicio que provee el catálogo y renderizado en servidor (SSR) con prerender.

## Páginas

| Ruta | Página | Contenido |
|---|---|---|
| `/` | Inicio | Portada con imagen principal |
| `/nosotros` | Sobre nosotros | Presentación de la tienda |
| `/productos` | Productos | Catálogo: una tarjeta por moto con imagen, nombre, descripción y precio |
| `/contacto` | Contacto | Página de contacto |
| cualquier otra | — | Redirige al inicio |

La cabecera (menú con `routerLink`) y el pie de página son componentes compartidos.

## Stack

- Angular 21 con componentes standalone y la nueva sintaxis de control de flujo (`@for`)
- Angular Router
- Angular SSR (`@angular/ssr` + Express) con prerender de las rutas
- Tests unitarios con Vitest + jsdom (`@angular/build:unit-test`)
- TypeScript

## Cómo ejecutar

Requisitos: Node.js 20 o superior.

```bash
npm ci
npm start             # http://localhost:4200
npm test              # tests unitarios (modo watch)
npx ng test --watch=false   # tests una sola vez
npm run build         # compila cliente + servidor en dist/motos
npm run serve:ssr:motos     # sirve la versión SSR compilada
```

## Tests

| Archivo | Qué comprueba |
|---|---|
| `services/products.spec.ts` | El servicio devuelve las 4 motos, ids únicos, precio > 0, imagen válida y la marca bien escrita |
| `pages/products/products.spec.ts` | La página pinta una tarjeta por producto (con un servicio simulado), los datos de cada tarjeta y el caso de catálogo vacío |
| `components/header/header.spec.ts` | El menú tiene los 4 enlaces con sus rutas |
| `app.spec.ts` | La app pinta cabecera, contenido y pie; `/productos` muestra el catálogo y una ruta inexistente redirige al inicio |

## Estructura

```
src/app/
├── components/   # header, footer
├── pages/        # home, about, products, contact
├── services/     # products.ts: catálogo de motos
├── app.routes.ts
└── app.routes.server.ts   # prerender SSR
public/Imagen/    # fotos de las motos
```

## Qué aprendí

- Organizar una app Angular en componentes, páginas y servicios.
- Inyectar un servicio en un componente y pintar listas con `@for` y `track`.
- Configurar rutas, redirecciones y navegación con `routerLink`.
- Activar SSR y prerender en Angular.
- Probar componentes y servicios: simular el servicio con `useValue`, consultar el DOM renderizado y probar la navegación con `RouterTestingHarness`.
