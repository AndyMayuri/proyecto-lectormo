# OlympusScan 📚

API REST para una plataforma de lectura y gestión de manhwas, desarrollada con **Node.js, Express y Supabase**.

El proyecto busca ofrecer funcionalidades para administrar un catálogo de manhwas, gestionar usuarios, organizar bibliotecas personales y llevar un registro del progreso de lectura.

## 🚀 Tecnologías utilizadas

- **Node.js:** entorno de ejecución de JavaScript.
- **Express:** framework para desarrollar la API REST.
- **JavaScript (ES Modules):** lenguaje utilizado para la lógica del servidor.
- **Supabase:** base de datos PostgreSQL y autenticación de usuarios.
- **Supabase Auth:** registro y autenticación de usuarios mediante tokens JWT.
- **Postman:** pruebas de endpoints y validación de respuestas HTTP.

## 📂 Estructura del proyecto

```text
proyecto-lectormo/
│
├── config/
│   └── supabase.js
│
├── controllers/
│   ├── manhwaController.js
│   ├── usuarioController.js
│   ├── bibliotecaController.js
│   └── historialController.js
│
├── data/
│
├── middlewares/
│   └── verificarToken.js
│
├── routes/
│   ├── manhwaRouter.js
│   ├── usuarioRouter.js
│   ├── bibliotecaRouter.js
│   └── historialRouter.js
│
├── server.js
├── package.json
├── package-lock.json
└── .env
```

## ⚙️ Funcionalidades

### 1. Gestión de manhwas

Permite administrar el catálogo de manhwas.

- Consultar todos los manhwas.
- Buscar un manhwa por ID.
- Buscar manhwas por título.
- Filtrar manhwas por género.
- Agregar nuevos manhwas.
- Actualizar información del manhwa.
- Eliminar manhwas.

### 2. Gestión de usuarios

Integración con Supabase Auth para:

- Registrar nuevos usuarios.
- Iniciar sesión.
- Autenticar usuarios mediante tokens.
- Proteger rutas que requieren autenticación.

### 3. Biblioteca personal

Cada usuario autenticado puede gestionar su propia biblioteca.

- Consultar su biblioteca.
- Agregar manhwas a su biblioteca.
- Eliminar manhwas de su biblioteca.

### 4. Historial de lectura

Permite registrar individualmente los capítulos leídos por cada usuario.

- Registrar capítulos leídos.
- Guardar la fecha y hora de lectura.
- Validar que el capítulo exista dentro del total disponible.
- Evitar registros duplicados del mismo capítulo.

## 🔗 Endpoints de la API

Base URL:

```http
http://localhost:3000
```

### Manhwas

| Método | Endpoint | Descripción |
|---|---|---|
| GET | `/api/manhwas` | Obtener todos los manhwas |
| GET | `/api/manhwas/:id` | Obtener manhwa por ID |
| GET | `/api/manhwas/titulo/:titulo` | Buscar por título |
| GET | `/api/manhwas/genero/:genero` | Filtrar por género |
| POST | `/api/manhwas` | Crear un manhwa |
| PATCH | `/api/manhwas/:id` | Actualizar un manhwa |
| DELETE | `/api/manhwas/:id` | Eliminar un manhwa |

### Usuarios

| Método | Endpoint | Descripción |
|---|---|---|
| POST | `/api/usuario/...` | Operaciones de usuario |

Los endpoints específicos de registro e inicio de sesión se encuentran definidos en el router correspondiente.

### Biblioteca

| Método | Endpoint | Descripción |
|---|---|---|
| GET | `/api/biblioteca` | Obtener biblioteca personal |
| POST | `/api/biblioteca/:manhwaId` | Agregar manhwa |
| DELETE | `/api/biblioteca/:manhwaId` | Eliminar manhwa |

### Historial de lectura

| Método | Endpoint | Descripción |
|---|---|---|
| POST | `/api/historial/:manhwaId/:capitulo` | Registrar capítulo leído |

El historial se encuentra en desarrollo y se incorporarán nuevas operaciones de consulta y administración.

## 🔐 Autenticación y seguridad

Las rutas privadas utilizan un middleware de autenticación que verifica los tokens JWT proporcionados por Supabase Auth.

Para acceder a estas rutas es necesario enviar el encabezado:

```http
Authorization: Bearer TU_ACCESS_TOKEN
```

Además, se utilizan políticas **Row Level Security (RLS)** para proteger los datos personales y limitar el acceso a los registros correspondientes a cada usuario.

## 🛠️ Instalación y ejecución

### 1. Clonar el repositorio

```bash
git clone https://github.com/AndyMayuri/proyecto-lectormo.git
```

### 2. Ingresar al proyecto

```bash
cd proyecto-lectormo
```

### 3. Instalar dependencias

```bash
npm install
```

### 4. Configurar variables de entorno

Crear un archivo `.env` en la raíz del proyecto con las credenciales de Supabase.

```env
SUPABASE_URL=tu_url_de_supabase
SUPABASE_PUBLISHABLE_KEY=tu_clave_publica
```

Los nombres de las variables deben coincidir con los utilizados en `config/supabase.js`.

**Importante:** no compartir ni subir las credenciales privadas al repositorio.

### 5. Ejecutar el servidor

```bash
node server.js
```

El servidor estará disponible en:

```http
http://localhost:3000
```

## 🧪 Pruebas

Los endpoints se prueban utilizando **Postman**, verificando:

- Respuestas HTTP.
- Validaciones de datos.
- Manejo de errores.
- Autenticación de usuarios.
- Permisos de acceso.
- Integridad de las relaciones entre tablas.

## 📌 Estado del proyecto

El proyecto se encuentra en desarrollo.

Actualmente se trabaja en la implementación de las funcionalidades de biblioteca e historial de lectura, junto con la integración de Supabase para la persistencia de datos y autenticación.

## 👨‍💻 Autor

**Andy Mayuri**

Proyecto desarrollado con fines de aprendizaje y práctica de desarrollo backend, diseño de API REST, bases de datos relacionales y autenticación de usuarios.
