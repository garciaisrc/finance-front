# finance-front

Frontend de una aplicación financiera construida con **Angular + Spring Boot**,
que consume la API del backend ([finance-back](https://github.com/garciaisrc/finance-back))
vía un patrón de puertos y adaptadores.

## Stack

- **Angular 22** (standalone components, builder `@angular/build:application`)
- **RxJS**
- **Vitest** para unit tests

## Arquitectura

```
src/app/
├── core/
│   ├── repositories/       # interfaces abstractas (puertos)
│   │   └── impl/           # implementaciones HTTP (adaptadores)
│   ├── services/
│   ├── guards/
│   └── interceptors/
├── features/
│   ├── auth/login/
│   ├── usuarios/usuarios-list/
│   └── creditos/calculadora/
├── layout/
└── shared/
```

## Funcionalidades

- **Auth**: login contra `/api/v1/login` con cookie `HttpOnly`, guard de rutas e
  interceptor para las peticiones autenticadas.
- **Usuarios**: listado/CRUD consumiendo el backend.
- **Créditos**: calculadora de crédito (interés vencido / cuota fija).

## Cómo correr

Requiere Node y Angular CLI (o levantarlo dockerizado junto al resto del proyecto,
ver `docker-compose.yml` en la raíz).

```bash
npm install
ng serve
```

La app queda disponible en `http://localhost:4200/` y espera el backend en
`http://localhost:8081/api/v1` (ver `src/environments/environment.ts`).

Tests:

```bash
ng test
```

Build de producción:

```bash
ng build --configuration production
```
