CREATE DATABASE  Renta
GO
USE  Renta
GO

CREATE TABLE tblCliente
(idCliente INT IDENTITY(1,1) PRIMARY KEY NOT NULL,
Nombre VARCHAR(40),
Apellido VARCHAR(60),
DUI INT,
Dirccion VARCHAR(200),
Telefono INT)

CREATE TABLE tblAccesorio
(idAccesorio INT IDENTITY(1,1) PRIMARY KEY NOT NULL,
Nombre VARCHAR(50),
Stock INT,
Descripcion VARCHAR)

CREATE TABLE tblAlquiler
(idAlquiler INT IDENTITY(1,1) PRIMARY KEY NOT NULL,
idAccesorio INT,
Precio VARCHAR,
FormaDePago VARCHAR)

CREATE TABLE tblDetalleAccesorio	
(idAccesorio INT,
Cantidad INT,
EstadoAccesorio VARCHAR(50),
Precio VARCHAR(50))

CREATE TABLE tblDetalleAlquiler
(idCliente INT,
idAlquiler INT,
FechaPrestamo DATETIME,
FechaRetorno DATETIME)

ALTER TABLE tblDetalleAccesorio ADD CONSTRAINT FK_tblDetalleAccesorio_idAccesorio FOREIGN KEY (idAccesorio) REFERENCES tblAccesorio(idAccesorio)
ALTER TABLE tblDetalleAlquiler ADD CONSTRAINT FK_tblDetalleAlquiler_idAlquiler FOREIGN KEY (idAlquiler) REFERENCES tblAlquiler(idAlquiler)
ALTER TABLE tblDetalleAlquiler ADD CONSTRAINT FK_tblDetalleAlquiler_idCliente FOREIGN KEY (idCliente) REFERENCES tblCliente(idCliente)