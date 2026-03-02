const sequelize = require("../config/database");

const db = {};

db.sequelize = sequelize;
db.Sequelize = require("sequelize");

// Import des modèles
db.Categorie = require("./categorie");
db.Specialite = require("./specialite");
db.Artisan = require("./artisan");

// Relations

// Specialite -> Categorie
db.Specialite.belongsTo(db.Categorie, {
  foreignKey: "categorie_id",
  as: "categorie"
});

db.Categorie.hasMany(db.Specialite, {
  foreignKey: "categorie_id",
  as: "specialites"
});

// Artisan -> Specialite
db.Artisan.belongsTo(db.Specialite, {
  foreignKey: "specialite_id",
  as: "specialite"
});

db.Specialite.hasMany(db.Artisan, {
  foreignKey: "specialite_id",
  as: "artisans"
});

module.exports = db;

