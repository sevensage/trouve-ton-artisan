-- ===============================
-- TABLE CATEGORIE
-- ===============================

CREATE TABLE categorie (
    id SERIAL PRIMARY KEY,
    nom VARCHAR(100) NOT NULL UNIQUE
);

-- ===============================
-- TABLE SPECIALITE
-- ===============================

CREATE TABLE specialite (
    id SERIAL PRIMARY KEY,
    nom VARCHAR(100) NOT NULL,
    categorie_id INTEGER NOT NULL,
    CONSTRAINT fk_specialite_categorie
        FOREIGN KEY (categorie_id)
        REFERENCES categorie(id)
        ON DELETE CASCADE
);

-- ===============================
-- TABLE ARTISAN
-- ===============================

CREATE TABLE artisan (
    id SERIAL PRIMARY KEY,
    nom VARCHAR(150) NOT NULL,
    note DECIMAL(2,1) CHECK (note >= 0 AND note <= 5),
    ville VARCHAR(100) NOT NULL,
    a_propos TEXT NOT NULL,
    email VARCHAR(150) NOT NULL,
    site_web VARCHAR(255),
    top BOOLEAN DEFAULT FALSE,
    specialite_id INTEGER NOT NULL,
    CONSTRAINT fk_artisan_specialite
        FOREIGN KEY (specialite_id)
        REFERENCES specialite(id)
        ON DELETE CASCADE
);
