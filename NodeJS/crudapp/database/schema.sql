-- Se ejecuta dentro de la base configurada en DB_NAME mediante npm run db:init.
-- No modifica ni elimina tablas existentes.
IF OBJECT_ID(N'dbo.Usuarios', N'U') IS NULL
BEGIN
    CREATE TABLE dbo.Usuarios (
        id INT IDENTITY(1,1) NOT NULL CONSTRAINT PK_Usuarios PRIMARY KEY,
        usuario NVARCHAR(50) COLLATE Latin1_General_100_CI_AS NOT NULL,
        password_hash VARCHAR(512) NOT NULL,
        creado_en DATETIME2(0) NOT NULL CONSTRAINT DF_Usuarios_creado_en DEFAULT SYSUTCDATETIME(),
        CONSTRAINT UQ_Usuarios_usuario UNIQUE (usuario)
    );
END;
