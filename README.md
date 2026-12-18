# Signus

Sistema web de ventas e inventario para una pizzería: tienda en línea para clientes y panel interno para el personal. Tiene un frontend en Angular y una API REST en Spring Boot, con autenticación JWT y permisos por rol.

> Proyecto académico desarrollado en equipo en la Universidad Privada del Norte (UPN).

## Mi participación

Desarrollé la mayor parte del sistema, tanto el backend como el frontend: el modelo de datos, la API REST, la seguridad con JWT y roles, y las pantallas de la tienda y del panel interno.

## Funcionalidades

**Clientes (tienda en línea)**
- Registro e inicio de sesión
- Catálogo de productos con detalle
- Carrito, checkout y compra en línea
- Historial de pedidos y perfil

**Personal (panel interno)**
- Gestión de productos, categorías, clientes, empleados y métodos de pago
- Inventario: stock, movimientos y operaciones de entrada y salida
- Registro de ventas en tienda física
- Seguimiento de pedidos y ventas

**Roles y permisos**

| Rol | Acceso |
|---|---|
| `ADMIN` | Todo el sistema |
| `VENTAS` | Ventas, clientes y pedidos |
| `ALMACEN` | Productos e inventario |
| `PEDIDOS` | Gestión de pedidos |
| `CLIENTE` | Tienda, carrito y sus pedidos |

## Tecnologías

| Capa | Stack |
|---|---|
| Frontend | Angular 19, PrimeNG, Tailwind CSS, Chart.js |
| Backend | Java 17, Spring Boot 3.5, Spring Security, Spring Data JPA |
| Seguridad | JWT (jjwt), contraseñas con BCrypt, control de acceso por rol |
| Base de datos | PostgreSQL (Supabase) |
| Archivos | Google Cloud Storage (imágenes de productos) |
| Documentación de API | Swagger / OpenAPI (`/api/swagger-ui`) |
| Despliegue | Docker, Google Cloud Run |

## Estructura

```
signus/
├── backend/    API REST en Spring Boot
│   └── src/main/java/com/example/signusbackend/
│       ├── auth/        Login de clientes, empleados y admin
│       ├── controller/  Endpoints REST
│       ├── entity/      Entidades JPA
│       ├── repository/  Repositorios
│       ├── service/     Lógica de negocio
│       └── security/    Configuración de seguridad y JWT
└── frontend/   Aplicación Angular
    └── src/app/
        ├── core/        Servicios, modelos, guards e interceptores
        ├── features/    Páginas de clientes, empleados y admin
        ├── layouts/     Plantillas de cada área
        └── shared/      Componentes compartidos
```

## Cómo ejecutarlo

**Backend**

1. Copia `backend/.env.example` como `backend/.env` y completa los datos de tu base PostgreSQL y el secreto JWT.
2. Si usarás la carga de imágenes, coloca la llave de tu cuenta de servicio de Google Cloud y apunta `GCP_CREDENTIALS_PATH` a ella.
3. Ejecuta:

```bash
cd backend
./mvnw spring-boot:run
```

La API queda en `http://localhost:8080/api` y la documentación en `http://localhost:8080/api/swagger-ui`.

**Frontend**

```bash
cd frontend
npm install
npm start
```

La aplicación queda en `http://localhost:4200` y usa la API local (`src/environments/environment.ts`).
