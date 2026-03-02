const { DataTypes } = require("sequelize");
const sequelize = require("../config/database");

const Artisan = sequelize.define("Artisan", {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
  },
  nom: DataTypes.STRING,
  note: DataTypes.DECIMAL(2,1),
  ville: DataTypes.STRING,
  a_propos: DataTypes.TEXT,
  email: DataTypes.STRING,
  site_web: DataTypes.STRING,
  top: DataTypes.BOOLEAN,
  specialite_id: DataTypes.INTEGER
}, {
  tableName: "artisan",
  timestamps: false
});

module.exports = Artisan;

