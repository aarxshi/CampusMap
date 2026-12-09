CREATE DATABASE IF NOT EXISTS dscenav CHARACTER SET utf8mb4;
USE dscenav;

CREATE TABLE buildings (
  id    VARCHAR(10) PRIMARY KEY,   -- '1', 'C', 'GATE1'
  name  VARCHAR(100) NOT NULL,
  type  ENUM('Academic','Amenities','Hostels','Parking','Gates') NOT NULL,
  depts JSON NOT NULL,
  img   VARCHAR(255)
);

CREATE TABLE entrances (
  id          INT AUTO_INCREMENT PRIMARY KEY,
  building_id VARCHAR(10) NOT NULL,
  lng         DOUBLE NOT NULL,
  lat         DOUBLE NOT NULL,
  FOREIGN KEY (building_id) REFERENCES buildings(id) ON DELETE CASCADE
);

CREATE TABLE footprints (
  feature_id VARCHAR(10) PRIMARY KEY,  -- properties.id in build.geojson
  geometry   JSON NOT NULL
);

CREATE TABLE paths (
  id       INT AUTO_INCREMENT PRIMARY KEY,
  highway  VARCHAR(20),
  stub     BOOLEAN NOT NULL DEFAULT FALSE,
  geometry JSON NOT NULL
);

ALTER TABLE dscenav.footprints ADD COLUMN map_id INT;