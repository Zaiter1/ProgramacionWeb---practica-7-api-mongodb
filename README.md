
# Práctica 7 - API REST de productos con MongoDB

## Autor

- Miguel Ángel Zaiter Balbuena
- Matrícula: 2025-0928
- Asignatura: Programación Web
- ITLA

## Descripción

API REST desarrollada con Node.js, Express y Mongoose para gestionar productos mediante operaciones CRUD, utilizando MongoDB como base de datos persistente.

## Tecnologías utilizadas

- Node.js
- Express
- MongoDB Atlas
- Mongoose
- dotenv
- Postman
- Git y GitHub

## Cómo ejecutar

### 1. Instalar las dependencias

```bash
npm install
```

### 2. Configurar las variables de entorno

Crear un archivo `.env` en la raíz del proyecto con las siguientes variables:

```env
MONGODB_URI=tu_cadena_de_conexion_a_mongodb
PORT=3000
```

### 3. Iniciar el servidor

```bash
npm run dev
```

El servidor corre en http://localhost:3000

## Endpoints

| Método | Ruta | Descripción | Estado |
| --- | --- | --- | --- |
| GET | /productos | Listar todos los productos | Implementado |
| GET | /productos/:id | Obtener un producto por ID | Implementado |
| POST | /productos | Crear un producto | Implementado |
| PUT | /productos/:id | Actualizar un producto | Implementado |
| DELETE | /productos/:id | Eliminar un producto | Implementado |

## Ejemplo de producto

```json
{
    "nombre": "Teclado ",
    "descripcion": "Teclado RGB",
    "precio": 2500
}
```

## Códigos de respuesta HTTP

- 200 OK: Operación realizada correctamente.
- 201 Created: Producto creado correctamente.
- 400 Bad Request: Datos o identificador inválidos.
- 404 Not Found: Producto no encontrado.
- 500 Internal Server Error: Error interno del servidor.

## Persistencia de datos

Los productos se almacenan en MongoDB Atlas, en la base de datos `tienda` y la colección `productos`, permitiendo conservar la información después de reiniciar el servidor.

## Metodología Git Flow

Para el desarrollo del proyecto se utilizaron las siguientes ramas:

- `main`: Versión final del proyecto.
- `qa`: Entorno de pruebas.
- `developer`: Integración de funcionalidades.
- `feature/*`: Desarrollo individual de funcionalidades.

Flujo de integración:

`feature → developer → qa → main`

## Pruebas

Las operaciones CRUD, las validaciones, los códigos de respuesta HTTP y la persistencia de datos fueron comprobados mediante Postman.


