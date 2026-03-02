const express = require('express');
const router = express.Router();
const db = require('../models');

const Categorie = db.Categorie;
const Specialite = db.Specialite;

// GET toutes les catégories
router.get('/', async (req, res) => {
  try {
    const categories = await Categorie.findAll({
      include: [
        {
          model: Specialite,
          as: "specialites"
        }
      ]
    });

    res.json(categories);

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;

