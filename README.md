# El Salto del Fraile

Sitio web del restaurante El Salto del Fraile (La Herradura, Chorrillos) con panel de administración.

- **Frontend:** React (puerto 3000)
- **Backend:** API con Node.js + Express (puerto 4000), en la carpeta `server/`
- **Base de datos:** MySQL en Docker (puerto 3306) + phpMyAdmin (puerto 8080)

## Requisitos

Instala esto antes de empezar:

- [Node.js](https://nodejs.org) **versión 22 o superior**
- [Docker Desktop](https://www.docker.com/products/docker-desktop/) (debe estar **abierto** cuando uses el proyecto)
- [Git](https://git-scm.com)

## Instalación (solo la primera vez)

Abre una terminal y ejecuta, uno por uno:

```powershell
git clone https://github.com/cardenasromanjonathan-art/SaltoDelFrayle.git
cd SaltoDelFrayle
npm install
copy .env.example .env
docker compose up -d
```

> En Mac o Linux usa `cp .env.example .env` en lugar de `copy`.

**No necesitas ninguna base de datos previa.** La primera vez que arranca, la API crea sola todas las tablas y las llena con datos de ejemplo (mesas, platos, reservas, mensajes). Cada persona tiene su propia base de datos en su computadora.

## Arrancar el proyecto

Necesitas **dos terminales** abiertas en la carpeta del proyecto:

**Terminal 1 — la API:**

```powershell
npm run api
```

Debe decir `API lista en http://localhost:4000/api`.

**Terminal 2 — la web:**

```powershell
npm start
```

Se abre solo en http://localhost:3000.

La próxima vez solo tienes que abrir Docker Desktop, ejecutar `docker compose up -d` y luego los dos comandos de arriba.

## Entrar al panel de administración

1. Ve a http://localhost:3000/acceso
2. Usa el correo y la contraseña que están en tu archivo `.env`. Por defecto son:
   - **Correo:** `admin@admin.com.pe`
   - **Contraseña:** `admin 123`

Puedes cambiarlos en el `.env` (`ADMIN_EMAIL` y `ADMIN_PASSWORD`) y reiniciar la API.

## Ver la base de datos (phpMyAdmin)

- http://localhost:8080
- **Usuario:** `root`
- **Contraseña:** la de `DB_PASSWORD` en tu `.env` (por defecto `cambia-esta-clave`)

## Problemas comunes

| Mensaje o problema | Solución |
|---|---|
| `No se pudo conectar a MySQL` | Docker Desktop no está abierto, o falta ejecutar `docker compose up -d`. |
| `port is already allocated` o error con el puerto 3306 | Tienes otro MySQL encendido (por ejemplo el de XAMPP). Apágalo y vuelve a ejecutar `docker compose up -d`. |
| `bad option: --env-file-if-exists` | Tu Node.js es antiguo. Instala la versión 22 o superior. |
| El panel me saca y me pide iniciar sesión otra vez | Es normal cada vez que se reinicia la API: las sesiones se guardan en memoria. |
| La web carga pero sin datos | La API (terminal 1) no está corriendo. |

## Estructura

```
server/          API (index.js) y estructura de la base de datos (schema.sql)
src/Components/  Pantallas de la web y del panel
src/lib/         Conexión con la API (storageService.js) y datos del restaurante
public/img/      Imágenes del sitio
docker-compose.yml  MySQL + phpMyAdmin
.env.example     Configuración de ejemplo (copiar como .env)
```

Las imágenes que sube el administrador se guardan en `server/uploads/` y no se suben a GitHub: cada uno tiene las suyas.
