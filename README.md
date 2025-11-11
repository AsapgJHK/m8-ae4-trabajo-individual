## 🛡️ Autenticación JWT en Node.js y Express

Este proyecto es un ejercicio práctico para implementar un sistema básico de autenticación utilizando **JSON Web Tokens (JWT)** en una API REST construida con Node.js y el framework Express.

El objetivo principal es entender cómo generar tokens al iniciar sesión y cómo utilizar un middleware para proteger rutas de acceso.

## 🚀 Tecnologías Utilizadas

* **Node.js**
* **Express:** Framework web.
* **JSON Web Token (JWT):** Estándar de autenticación.
* **`jsonwebtoken`:** Librería para la gestión de JWT.
* **`body-parser`:** Middleware para manejar datos JSON en las peticiones.

## 📂 Estructura del Proyecto

El proyecto es simple y autocontenido, utilizando un único archivo principal:

```

/jwt-auth-project
├── server.js               \# Lógica del servidor, rutas y middleware JWT
├── package.json            \# Dependencias del proyecto
└── node\_modules/           \# Módulos instalados

````

## ⚙️ Instalación y Ejecución

Sigue estos pasos para poner el proyecto en marcha:

### 1. Inicializar el Proyecto

```bash
npm init -y
````

### 2\. Instalar Dependencias

```bash
npm install express jsonwebtoken body-parser
```

### 3\. Configurar el Archivo

Asegúrate de que el contenido del archivo `server.js` con la implementación del ejercicio esté listo.

### 4\. Ejecutar el Servidor

```bash
node server.js
```

El servidor se iniciará en el puerto **3000**:

```
🚀 Servidor Express ejecutándose en http://localhost:3000
```

## 🛣️ Endpoints de la API

| Método | Ruta | Descripción | Seguridad |
| :--- | :--- | :--- | :--- |
| `POST` | `/register` | Registra un nuevo usuario (simulado). | Abierta |
| `POST` | `/login` | Inicia sesión y **devuelve un JWT** si las credenciales son correctas. | Abierta |
| `GET` | `/profile` | **Ruta protegida**. Requiere un JWT válido en el encabezado `Authorization`. | **JWT Required** |

-----

## 🔒 Flujo de Autenticación (Pruebas)

Utiliza herramientas como Postman o Insomnia para probar el flujo de autenticación.

### Paso 1: Registro de Usuario

**Petición:** `POST http://localhost:3000/register`

```json
{
    "email": "usuario@ejemplo.com",
    "password": "mi_clave_secreta"
}
```

### Paso 2: Inicio de Sesión y Obtención del Token

**Petición:** `POST http://localhost:3000/login`

```json
{
    "email": "usuario@ejemplo.com",
    "password": "mi_clave_secreta"
}
```

**Respuesta exitosa:**

```json
{
    "message": "Inicio de sesión exitoso.",
    "token": "eyJhbGciOiJIUzI1NiI..." // Copiar este valor
}
```

### Paso 3: Acceso a Ruta Protegida

Para acceder a `/profile`, debes incluir el token en el encabezado `Authorization` con el esquema **Bearer**.

**Petición:** `GET http://localhost:3000/profile`
**Encabezado (Header):**

```
Authorization: Bearer <TU_TOKEN_JWT_AQUÍ>
```

#### Resultado Esperado:

  * **Con Token Válido:** Respuesta `200 OK` con los datos del perfil.
  * **Sin Token / Token Falso:** Respuesta `401 Unauthorized` o `403 Forbidden`.

## ⚙️ Middleware Clave

El corazón de la protección de rutas se encuentra en el middleware `authenticateJWT` dentro de `server.js`:

```javascript
// Este middleware verifica la validez del token
const authenticateJWT = (req, res, next) => {
    // 1. Extrae el token del encabezado "Authorization: Bearer <token>"
    const token = req.headers.authorization.split(' ')[1];
    
    // 2. Usa jwt.verify() para chequear la firma y la expiración.
    jwt.verify(token, JWT_SECRET, (err, user) => {
        if (err) {
            // Error si la firma es incorrecta o el token expiró.
            return res.status(403).json({ message: "Token no válido o expirado." });
        }
        req.user = user; // Datos del Payload disponibles para la ruta
        next();
    });
};
```

```
```
