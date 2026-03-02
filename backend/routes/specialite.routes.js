const express = require('express');
const router = express.Router();
const { Specialite, Artisan } = require('../models');

// GET toutes les spécialités
router.get('/', async (req, res) => {
  try {
    const specialites = await Specialite.findAll({
      include: Artisan
    });
    res.json(specialites);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;

