# FotoGalería Cloud

Aplicación web para guardar, organizar y consultar fotografías. Desarrollada como parte del reto personal de programación de Adviento 2026.

El frontend de Angular permite subir imágenes, crear y eliminar etiquetas, asignarlas a las fotos y filtrar la galería por una etiqueta. FastAPI valida archivos JPG o PNG de hasta **5 MB por archivo**. Los originales se guardan en Cloudinary y PostgreSQL conserva los identificadores, las URLs y las asignaciones de etiquetas.

## Estructura del repositorio

```text
backGalery/                  Backend FastAPI
├── app/                     Rutas, servicios, repositorios y modelos
├── alembic/                 Migraciones de PostgreSQL
├── alembic.ini              Configuración de Alembic
└── requirements.txt        Dependencias de Python
frontGalery/                 Frontend Angular
├── src/app/                 Componentes, modelos y servicios HTTP
├── src/environments/        URLs de la API por ambiente
├── package.json             Scripts y dependencias de Node.js
└── package-lock.json        Versiones resueltas del frontend
```

## Requisitos y versiones

Las versiones de Python y de los paquetes del backend se tomaron del entorno virtual local. Las dependencias de Angular se tomaron de `package-lock.json`.

| Entorno | Versión de referencia | Uso |
| --- | --- | --- |
| Python | `3.14.10` | Ejecuta FastAPI y Alembic. |
| PostgreSQL | `18` disponible en el equipo de desarrollo | Guarda los metadatos de fotos y etiquetas. |
| Node.js | `24.20.0` | Ejecuta Angular CLI y compila el frontend. |
| npm | `11.19.0` declarado en `package.json` | Instala las dependencias con `npm ci`. |
| Cloudinary | Cuenta y entorno de producto propios | Almacena los originales y proporciona las URLs HTTPS. |

### Backend

| Dependencia | Versión local | Responsabilidad |
| --- | --- | --- |
| `fastapi[standard]` | `0.168.0` | API HTTP, Swagger y herramientas de desarrollo. |
| Pydantic | `2.14.4` | Esquemas de entrada y respuesta. Se instala como dependencia de FastAPI. |
| `sqlalchemy` | `2.1.10` | Modelos, consultas y transacciones. |
| `psycopg[binary]` | `3.3.10` | Controlador de PostgreSQL. |
| `alembic` | `1.20.1` | Migraciones del esquema. |
| `python-dotenv` | `1.2.4` | Carga las variables locales del backend. |
| `Pillow` | `13.0.0` | Identifica y valida imágenes JPG y PNG. |
| `cloudinary` | `1.48.0` | Sube las imágenes a Cloudinary. |

`requirements.txt` declara las dependencias sin fijar sus versiones. Si necesitas reproducir exactamente el entorno de Python, usa las versiones de referencia de esta tabla al preparar tu entorno.

### Frontend

| Dependencia | Versión resuelta | Responsabilidad |
| --- | --- | --- |
| Angular | `22.3.3` | Componentes, navegación, formularios y cliente HTTP. |
| Angular CLI | `22.3.1` | Servidor de desarrollo y compilación. |
| Angular Material y CDK | `22.3.3` | Tarjetas, chips, selector, diálogo y tabla. |
| TypeScript | `6.0.3` | Tipado del código y los modelos de la API. |
| RxJS | `7.8.2` | Observables de las peticiones HTTP. |

Usa `npm ci` para instalar las versiones de `package-lock.json`. La interfaz carga Space Grotesk, IBM Plex Mono y Material Symbols desde Google Fonts. Con acceso a internet se reproducen las fuentes y los íconos del diseño.

## Instalación local

### 1. Clonar el repositorio

Reemplaza `URL_DEL_REPOSITORIO` por la URL HTTPS de GitHub. El segundo comando entra en la carpeta que Git crea para esta copia.

```powershell
git clone URL_DEL_REPOSITORIO fotogaleria-cloud
cd fotogaleria-cloud
```

### 2. Crear la base de datos

Arranca PostgreSQL y, si tienes `psql` disponible en la terminal, entra con un usuario administrador local. Puedes hacer la misma preparación desde pgAdmin creando un usuario con inicio de sesión y asignándolo como propietario de la base.

```powershell
psql -h localhost -p 5432 -U postgres -d postgres
```

Dentro de `psql`, ejecuta estos comandos. `\password` solicita la contraseña de forma interactiva.

```sql
CREATE ROLE fotogaleria_app LOGIN;
\password fotogaleria_app
CREATE DATABASE fotogaleria_cloud OWNER fotogaleria_app;
\q
```

Si ya tienes una base de desarrollo, usa en `DATABASE_URL` un usuario con permisos para aplicar la migración y trabajar con sus tablas. `5432` es el puerto del ejemplo. Usa el de tu servidor si configuraste otro.

### 3. Configurar el backend

Crea `backGalery/.env`, al mismo nivel que `alembic.ini`, con estos valores de ejemplo. Sustituye los datos ficticios por los de tu instalación y tu cuenta de Cloudinary.

```dotenv
DATABASE_URL=postgresql+psycopg://fotogaleria_app:CLAVE_FICTICIA@localhost:5432/fotogaleria_cloud
CLOUDINARY_URL=cloudinary://API_KEY_FICTICIA:API_SECRET_FICTICIO@NOMBRE_DE_TU_NUBE
```

- `DATABASE_URL` conecta tanto FastAPI como Alembic. Si la contraseña contiene caracteres reservados como `@`, `#` o `%`, codifícalos dentro de la URL. [Formato de conexión de SQLAlchemy](https://docs.sqlalchemy.org/en/20/core/engines.html#escaping-special-characters-such-as-signs-in-passwords)
- `CLOUDINARY_URL` se configura con los datos de **Settings → API Keys**. Las subidas apuntan a `fotogaleria-cloud` mediante `asset_folder`. Si quieres verificar la ubicación desde la consola, prepara esa carpeta en **Media Library → Folders** del mismo entorno. [Configuración del SDK de Cloudinary](https://cloudinary.com/documentation/django_integration#set-required-configuration-parameters)
- Guarda las credenciales en el entorno del backend. `.env` y `.venv/` están excluidos de Git. Los archivos `environment*.ts` de Angular se compilan dentro del frontend y contienen únicamente configuración pública.

En la **primera terminal**, desde la raíz del repositorio, crea el entorno virtual, instala los paquetes, aplica las migraciones y arranca la API:

```powershell
cd backGalery
py -3.14 -m venv .venv
.\.venv\Scripts\Activate.ps1
python -m pip install -r requirements.txt
python -m alembic upgrade head
python -m alembic current
fastapi dev app/main.py
```

Si PowerShell impide ejecutar `Activate.ps1`, puedes usar los ejecutables del entorno directamente desde `backGalery` después de crear `.venv`:

```powershell
.\.venv\Scripts\python.exe -m pip install -r requirements.txt
.\.venv\Scripts\python.exe -m alembic upgrade head
.\.venv\Scripts\python.exe -m alembic current
.\.venv\Scripts\fastapi.exe dev app/main.py
```

En macOS o Linux, ejecuta `python3.14 -m venv .venv` y `source .venv/bin/activate` desde `backGalery`. Con el entorno activo, los comandos `python -m pip`, `python -m alembic` y `fastapi dev` son los mismos.

El estado de la API se consulta en [GET `/api/health`](http://localhost:8000/api/health) y las rutas se pueden probar desde [Swagger UI](http://localhost:8000/docs). Alembic debe informar una revisión con `(head)` tras aplicar el esquema.

### 4. Arrancar el frontend

En una **segunda terminal**, desde la raíz del repositorio:

```powershell
cd frontGalery
npm ci
npm start
```

Abre [http://localhost:4200](http://localhost:4200). `frontGalery/src/environments/environment.ts` apunta a `http://localhost:8000/api`. El backend permite el origen `http://localhost:4200` mediante CORS. Si usas otro host, otro puerto o `127.0.0.1` en el navegador, ajusta `allow_origins` en `backGalery/app/main.py` al origen exacto del frontend.

## API principal

| Método y ruta | Uso |
| --- | --- |
| `GET /api/health` | Comprobar que FastAPI está en ejecución. |
| `GET /api/photos` | Listar fotos con `id`, `secure_url` y `tags`. |
| `GET /api/photos?tag_id=3` | Listar fotos asociadas a la etiqueta `3`. |
| `POST /api/photo` | Subir JPG o PNG como `multipart/form-data`, en el campo `file`. |
| `DELETE /api/photo/{photo_id}` | Eliminar el registro y sus asignaciones en PostgreSQL. El archivo se conserva en Cloudinary. |
| `GET /api/tags` | Listar las etiquetas disponibles. |
| `POST /api/tag` | Crear una etiqueta con un cuerpo JSON como `{"name":"Naturaleza"}`. |
| `DELETE /api/tag/{tag_id}` | Eliminar la etiqueta y sus asignaciones. |
| `PUT /api/photo/{photo_id}/tags/{tag_id}` | Asignar una etiqueta. Devuelve `201` al crear la relación y `204` cuando ya existe. |

## Comprobaciones y compilación

Desde PowerShell puedes hacer una comprobación de lectura con ambos servicios en funcionamiento:

```powershell
Invoke-RestMethod http://localhost:8000/api/health
Invoke-RestMethod http://localhost:8000/api/photos
Invoke-RestMethod http://localhost:8000/api/tags
```

En una base nueva se espera el estado `ok` y los dos listados vacíos. Para comprobar el flujo completo, sube una imagen de prueba, crea una etiqueta, asígnala y verifica que el filtro devuelva la foto.

Para generar la compilación de Angular, ejecuta desde `frontGalery`:

```powershell
npm run build
```

Antes de publicar, configura la URL pública del backend y el origen permitido del frontend. El repositorio contiene `environment.prod.ts`, pero la configuración actual de Angular todavía requiere un `fileReplacements` para seleccionarlo en una compilación de producción. [Configuraciones por ambiente de Angular](https://angular.dev/tools/cli/environments)

Detén los servidores con `Ctrl+C` en sus respectivas terminales. Para salir del entorno virtual de Python, ejecuta `deactivate` en la terminal del backend.


