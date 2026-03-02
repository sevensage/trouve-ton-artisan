const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const Specialite = sequelize.define('Specialite', {
  nom: {
    type: DataTypes.STRING,
    allowNull: false
  },
  categorie_id: {
    type: DataTypes.INTEGER,
    allowNull: false
  }
}, {
  tableName: 'specialite',
  timestamps: false
});

module.exports = Specialite;

