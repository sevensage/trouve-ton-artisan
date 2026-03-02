-- =====================================================
-- Script de création de la base de données
-- Projet : Trouve ton artisan
-- Auteur : GNANDI
-- =====================================================

DROP DATABASE IF EXISTS trouve_ton_artisan;
CREATE DATABASE trouve_ton_artisan;
USE trouve_ton_artisan;

-- =====================================================
-- Table : categorie
-- =====================================================

CREATE TABLE categorie (
    id INT AUTO_INCREMENT PRIMARY KEY,
    nom VARCHAR(100) NOT NULL UNIQUE
);

-- =====================================================
-- Table : specialite
-- =====================================================

CREATE TABLE specialite (
    id INT AUTO_INCREMENT PRIMARY KEY,
    nom VARCHAR(100) NOT NULL,
    categorie_id INT NOT NULL,
    CONSTRAINT fk_specialite_categorie
        FOREIGN KEY (categorie_id)
        REFERENCES categorie(id)
        ON DELETE CASCADE
        ON UPDATE CASCADE
);

-- =====================================================
-- Table : artisan
-- =====================================================

CREATE TABLE artisan (
    id INT AUTO_INCREMENT PRIMARY KEY,
    nom VARCHAR(150) NOT NULL,
    note DECIMAL(2,1) CHECK (note >= 0 AND note <= 5),
    ville VARCHAR(100) NOT NULL,
    a_propos TEXT NOT NULL,
    email VARCHAR(150) NOT NULL,
    site_web VARCHAR(255),
    top BOOLEAN DEFAULT FALSE,
    specialite_id INT NOT NULL,
    CONSTRAINT fk_artisan_specialite
        FOREIGN KEY (specialite_id)
        REFERENCES specialite(id)
        ON DELETE CASCADE
        ON UPDATE CASCADE
);

