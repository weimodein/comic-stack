-- CBIS schema (SPEC §4). The stacks live in memory; these tables save them.
-- stack_position: 1 = bottom of the stack, highest = top.

CREATE DATABASE IF NOT EXISTS cbis CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE cbis;

CREATE TABLE IF NOT EXISTS genres (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(50) NOT NULL UNIQUE,
  stack_position INT NOT NULL
);

CREATE TABLE IF NOT EXISTS categories (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(50) NOT NULL UNIQUE,
  stack_position INT NOT NULL
);

CREATE TABLE IF NOT EXISTS comics (
  id INT AUTO_INCREMENT PRIMARY KEY,
  title VARCHAR(150) NOT NULL,
  author VARCHAR(100) NOT NULL,
  publisher VARCHAR(100) NOT NULL,
  genre_id INT NOT NULL,
  category_id INT NOT NULL,
  release_year SMALLINT NOT NULL,
  cover_image VARCHAR(255) NULL,
  description TEXT NULL,
  stack_position INT NOT NULL,
  created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (genre_id) REFERENCES genres(id),
  FOREIGN KEY (category_id) REFERENCES categories(id)
);

CREATE TABLE IF NOT EXISTS admins (
  id INT AUTO_INCREMENT PRIMARY KEY,
  username VARCHAR(50) NOT NULL UNIQUE,
  password_hash VARCHAR(255) NOT NULL,
  stack_position INT NOT NULL,
  created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP
);
