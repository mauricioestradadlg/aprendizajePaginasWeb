# CRUD App con Node.js y SQL Server

Primera etapa del proyecto: crear cuentas, iniciar sesión, mostrar `Hola, usuario` y salir. Las tres pantallas siguen el dibujo `pantallas proyecto.png`. El registro vuelve al inicio de sesión; no inicia sesión automáticamente.

## Ejecutar en tu equipo

Abre una terminal de PowerShell en la carpeta `crudapp`:

```powershell
npm.cmd install
npm.cmd run db:init
npm.cmd start
```

Abre **http://127.0.0.1:3000**. Entra en **Crear una cuenta aquí**, registra un usuario y después inicia sesión. Para detener el servidor, presiona `Ctrl+C`. `npm.cmd run dev` reinicia Node al modificar el código.

Usamos `npm.cmd` porque PowerShell puede bloquear `npm.ps1` con su política de ejecución. No necesitas cambiar esa política.

## Conexión local

La configuración corresponde a tu captura de SSMS:

| Ajuste | Valor |
| --- | --- |
| Servidor | `LAPTOPMAU\SQLEXPRESS` |
| Autenticación | Windows, con la cuenta que ejecuta Node.js |
| Base de datos | `CrudAppDB` |
| Controlador | `ODBC Driver 18 for SQL Server` |
| Cifrado | Activado |
| Confiar en el certificado local | Activado |

La autenticación de Windows no necesita usuario ni contraseña de SQL Server. Ejecuta la terminal con tu cuenta de Windows que ya conecta en SSMS. Las cuentas que creas en la web son registros de la aplicación, distintos de los accesos de SQL Server.

`npm.cmd run db:init` crea `.env` con un secreto aleatorio, crea `CrudAppDB` si falta y agrega `dbo.Usuarios` si falta. Puedes repetir el comando; conserva los registros existentes. Necesita que tu cuenta tenga permisos para crear esa base. Si prefieres otra base, cambia `DB_NAME` en `.env` antes de inicializarla.

Para ver las cuentas en SSMS, actualiza **Bases de datos**, abre `CrudAppDB` y ejecuta:

```sql
SELECT id, usuario, creado_en
FROM dbo.Usuarios
ORDER BY id;
```

`.env.example` documenta los ajustes. `.env` y `node_modules` están excluidos de Git. El puerto predeterminado es `3000` y el servidor escucha en `127.0.0.1`.

## Archivos principales

| Archivo | Responsabilidad |
| --- | --- |
| `app.js` | Comprobar SQL Server y arrancar el servidor |
| `src/app.js` | Rutas, validación, sesiones y protección de formularios |
| `src/database.js` | Conexión Windows mediante `mssql/msnodesqlv8` |
| `src/users.js` | Consultas SQL con parámetros |
| `src/passwords.js` | Hash de contraseñas con `scrypt` y sal aleatoria |
| `views/` y `public/styles.css` | Pantallas y estilos |
| `database/schema.sql` | Estructura de la tabla de usuarios |

Los usuarios tienen entre 3 y 50 caracteres: letras, números, punto, guion o guion bajo. Los nombres son únicos sin distinguir mayúsculas. Las contraseñas tienen entre 8 y 128 caracteres y distinguen mayúsculas. Se guardan hashes, nunca contraseñas en texto plano.

La sesión dura una hora. Para esta aplicación local, las sesiones se guardan en la memoria del servidor: al reiniciarlo, los usuarios deben volver a iniciar sesión, pero las cuentas permanecen en SQL Server. Las páginas privadas requieren una sesión válida y el botón **Salir** la destruye. Los formularios incluyen tokens CSRF y los intentos fallidos se limitan a 20 cada 15 minutos por IP.

## Comprobaciones

```powershell
npm.cmd run db:check
npm.cmd test
npm.cmd run test:sql
```

`db:check` verifica conexión y tabla. `test` ejecuta pruebas HTTP con un repositorio temporal sin necesitar SQL Server. `test:sql` prueba el flujo completo con tu base real: crea una cuenta temporal y la elimina al terminar.

Si aparece un error de conexión, comprueba que **SQL Server (SQLEXPRESS)** esté iniciado, que el controlador ODBC esté instalado y que uses la cuenta de Windows autorizada. Un error de SSPI puede indicar que el proceso se ejecuta con otra cuenta; prueba desde tu terminal habitual. Si falta la tabla, ejecuta `npm.cmd run db:init`. Si el puerto está ocupado (`EADDRINUSE`), cambia `PORT` en `.env`.

La lista de usuarios y las funciones de edición y borrado quedan para la siguiente etapa.

Referencias: [node-mssql](https://tediousjs.github.io/node-mssql/), [msnodesqlv8](https://github.com/TimelordUK/node-sqlserver-v8) y [sesiones de Express](https://expressjs.com/en/resources/middleware/session/).
