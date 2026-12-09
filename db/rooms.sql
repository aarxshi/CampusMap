USE dscenav;

CREATE TABLE IF NOT EXISTS users (
  id            INT AUTO_INCREMENT PRIMARY KEY,
  username      VARCHAR(50) NOT NULL UNIQUE,
  password_hash VARCHAR(100) NOT NULL,
  role          VARCHAR(20) NOT NULL DEFAULT 'admin'
);

CREATE TABLE floor_buildings (
  building_id VARCHAR(10) PRIMARY KEY,
  alias       VARCHAR(100),
  depts       JSON,
  dept_colors JSON
);

CREATE TABLE floors (
  building_id      VARCHAR(10) NOT NULL,
  floor            INT NOT NULL,
  label            VARCHAR(50) NOT NULL,
  digitized        BOOLEAN NOT NULL,
  background_image VARCHAR(255),
  PRIMARY KEY (building_id, floor)
);

CREATE TABLE rooms (
  building_id     VARCHAR(10) NOT NULL,
  floor           INT NOT NULL,
  room_id         VARCHAR(20) NOT NULL,
  room_number     VARCHAR(60),
  new_room_number VARCHAR(60),
  name            VARCHAR(100),
  type            VARCHAR(40),
  assignable      BOOLEAN NOT NULL,
  department      VARCHAR(100),
  used_for        VARCHAR(255),
  remarks         VARCHAR(255),
  points          JSON NOT NULL,
  PRIMARY KEY (building_id, floor, room_id),
  FOREIGN KEY (building_id, floor) REFERENCES floors(building_id, floor)
);

CREATE TABLE room_history (
  id          INT AUTO_INCREMENT PRIMARY KEY,
  building_id VARCHAR(10) NOT NULL,
  floor       INT NOT NULL,
  room_id     VARCHAR(20) NOT NULL,
  from_dept   VARCHAR(100),
  to_dept     VARCHAR(100),
  changed_by  INT,
  changed_at  TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (building_id, floor, room_id) REFERENCES rooms(building_id, floor, room_id),
  FOREIGN KEY (changed_by) REFERENCES users(id)
);
