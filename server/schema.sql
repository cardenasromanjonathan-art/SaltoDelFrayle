-- Base de datos de El Salto del Fraile (MySQL 8).
-- La API ejecuta este script al arrancar; también se puede pegar en la pestaña SQL de phpMyAdmin.
-- Los datos de ejemplo los inserta la API la primera vez (server/index.js).

CREATE TABLE IF NOT EXISTS mesas (
  id        VARCHAR(10)  PRIMARY KEY,
  number    VARCHAR(5),
  zone      VARCHAR(60)  NOT NULL,
  capacity  INT          NOT NULL,
  `view`    VARCHAR(120),
  icon      VARCHAR(10)
);

CREATE TABLE IF NOT EXISTS reservas (
  id                  VARCHAR(10)  PRIMARY KEY,
  name                VARCHAR(120) NOT NULL,
  email               VARCHAR(120),
  phone               VARCHAR(30),
  `date`              VARCHAR(20),
  dateKey             VARCHAR(10),
  `time`              VARCHAR(20),
  people              INT,
  zone                VARCHAR(60),
  tableId             VARCHAR(10),
  tableName           VARCHAR(120),
  occasion            VARCHAR(120),
  notes               TEXT,
  status              VARCHAR(20)  NOT NULL DEFAULT 'review',
  deposit             VARCHAR(20),
  depositState        VARCHAR(60),
  paymentMethod       VARCHAR(60),
  paymentReference    VARCHAR(60),
  cancellationPolicy  VARCHAR(200),
  cancellationReason  TEXT,
  refundStatus        VARCHAR(20),
  adminNotes          TEXT,
  cancelledAt         VARCHAR(30),
  createdAt           VARCHAR(30),
  FOREIGN KEY (tableId) REFERENCES mesas(id)
);

CREATE TABLE IF NOT EXISTS bloqueos (
  id         VARCHAR(30)  PRIMARY KEY,
  tableId    VARCHAR(10)  NOT NULL,
  `date`     VARCHAR(20),
  shift      VARCHAR(20),
  reason     VARCHAR(200),
  createdAt  VARCHAR(30),
  FOREIGN KEY (tableId) REFERENCES mesas(id)
);

CREATE TABLE IF NOT EXISTS mensajes (
  id            VARCHAR(10)  PRIMARY KEY,
  name          VARCHAR(120) NOT NULL,
  email         VARCHAR(120),
  phone         VARCHAR(30),
  subject       VARCHAR(200),
  message       TEXT,
  received      VARCHAR(40),
  receivedLong  VARCHAR(80),
  `day`         VARCHAR(20),
  status        VARCHAR(20)  DEFAULT 'pending',
  leido         BOOLEAN      DEFAULT FALSE,
  createdAt     VARCHAR(30)
);

CREATE TABLE IF NOT EXISTS postulaciones (
  id           INT AUTO_INCREMENT PRIMARY KEY,
  name         VARCHAR(120) NOT NULL,
  nationality  VARCHAR(150),
  document     VARCHAR(50),
  message      TEXT,
  contact      VARCHAR(160),
  consent      VARCHAR(80),
  createdAt    VARCHAR(30)
);

CREATE TABLE IF NOT EXISTS suscriptores (
  id     INT AUTO_INCREMENT PRIMARY KEY,
  name   VARCHAR(120),
  email  VARCHAR(120) NOT NULL UNIQUE,
  `date` VARCHAR(20)
);

CREATE TABLE IF NOT EXISTS platos (
  id           VARCHAR(40)  PRIMARY KEY,
  category     VARCHAR(30),
  name         VARCHAR(120) NOT NULL,
  price        DECIMAL(8,2),
  tags         JSON,
  description  TEXT,
  allergens    JSON,
  spicyLevel   INT,
  image        VARCHAR(200),
  history      TEXT
);
