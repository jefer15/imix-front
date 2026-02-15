## Imix -- Cliente Web (Angular + Signals + Tailwind)

------------------------------------------------------------------------

# Contexto del reto

Aplicación web desarrollada en Angular que permite:

-   Enviar solicitudes al backend
-   Visualizar el estado del procesamiento
-   Mostrar el resultado generado por IA
-   Manejar estados de carga y error

El frontend consume el servicio REST desarrollado en NestJS.

------------------------------------------------------------------------

# Arquitectura Frontend

## 🏗 Enfoque Arquitectónico

Se implementa una arquitectura modular basada en separación clara de
responsabilidades:

Cliente (Browser)\
↓\
Angular Application\
├── Core Layer\
│ ├── Services (HTTP / API)\
│ └── Models (Interfaces / Types)\
│\
├── Feature Layer\
│ └── Requests\
│ └── RequestsComponent (Standalone)\
│\
├── Shared Layer\
│ └── Pipes (requestStatus / requestStatusColor)\
│\
└── App Configuration\
└── app.config.ts

------------------------------------------------------------------------

## 📦 Separación de responsabilidades

### Feature Layer

-   Componente standalone `RequestsComponent`
-   Maneja interacción del usuario
-   Controla señales de estado (loading, error, response)

### Core Layer

-   `RequestService` para consumo HTTP
-   Modelos tipados para requests y responses

### Shared Layer

-   Pipes personalizados:
    -   requestStatus
    -   requestStatusColor

------------------------------------------------------------------------

# Flujo de funcionamiento

1.  Usuario escribe contenido
2.  Presiona "Enviar"
3.  Se activa estado loading
4.  Se realiza POST al backend
5.  Se muestra:
    -   Estado (PROCESSING / COMPLETED / FAILED)
    -   Resultado si existe
6.  Se maneja error si la solicitud falla

------------------------------------------------------------------------

# Manejo de estado

Se utilizan Angular Signals:

-   content()
-   loading()
-   error()
-   response()

### Ventajas

-   Reactividad simple
-   Sin necesidad de librerías externas
-   Código más limpio y predecible
-   Mejor control del ciclo de vida del estado

------------------------------------------------------------------------

# Manejo de errores

## Error de negocio

-   Estado FAILED
-   Mensaje controlado al usuario

## Error técnico

-   Error HTTP
-   Mensaje genérico: "Error al enviar la solicitud"

No se exponen detalles internos del backend.

------------------------------------------------------------------------

# Experiencia de usuario

-   Indicador visual de carga
-   Mensaje "Procesando con IA..."
-   Botón deshabilitado durante envío
-   Textarea bloqueado durante procesamiento
-   Feedback visual según estado

------------------------------------------------------------------------

# Seguridad

En producción se recomienda:

-   Interceptor HTTP para inyectar JWT
-   Manejo centralizado de errores
-   Variables de entorno por ambiente
-   Sanitización de inputs (prevención XSS)
-   No almacenamiento de información sensible en localStorage

------------------------------------------------------------------------

# Escalabilidad

El frontend está preparado para:

-   Modularización por features
-   Lazy loading
-   Separación clara de dominio
-   Posible integración futura con autenticación

------------------------------------------------------------------------

# 📱 Web y posible versión móvil

Si se requiere una interfaz móvil adicional:

## Enfoque Arquitectónico

-   Mantener backend único (API centralizada)
-   Implementar:
    -   Angular + PWA o
    -   Aplicación móvil con Ionic reutilizando lógica Angular

Separación clara entre: - Lógica de negocio (backend) - Presentación
(web / móvil)

------------------------------------------------------------------------

# Criterio Técnico

## 📦 Mejor modelo de despliegue

-   Build optimizado (`ng build --configuration production`)
-   Hosting estático en CDN (Vercel / S3 + CloudFront)
-   Cache control headers

## 📊 Escalabilidad

-   Aplicación completamente stateless
-   Escalable mediante CDN global
-   Separación total del backend

## 🚀 Mejoras para producción

-   Lazy loading por features
-   Implementar guardias de autenticación
-   Integrar manejo global de estado si crece la app
-   Implementar testing (Jest / Cypress)
-   Integrar monitoreo de errores (Sentry)

## 🎯 Límites de responsabilidad

Frontend: - Experiencia de usuario - Validaciones básicas - Consumo API

Backend: - Seguridad - Persistencia - Procesamiento IA

------------------------------------------------------------------------

# 🚀 Instalación

npm install\
ng serve

Por defecto:

http://localhost:4200

Asegurar backend en:

http://localhost:3000

------------------------------------------------------------------------

# 🔗 Endpoint Consumido

POST /requests

Payload:

{ "content": "texto ingresado por el usuario" }
