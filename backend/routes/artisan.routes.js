const express = require("express");
const router = express.Router();

const db = require("../models");
const Artisan = db.Artisan;
const Specialite = db.Specialite;
const Categorie = db.Categorie;
const { Op } = require("sequelize");

// ===================================
// 📂 LISTE DES CATEGORIES (POUR LE MENU)
// ===================================
router.get("/categories", async (req, res) => {
  try {
    const categories = await Categorie.findAll({
      attributes: ["id", "nom"]
    });

    res.json(categories);

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// ===================================
// 🔎 RECHERCHE
// ===================================
router.get("/search/:motcle", async (req, res) => {
  try {
    const { motcle } = req.params;

    const artisans = await Artisan.findAll({
      where: {
        nom: {
          [Op.like]: `%${motcle}%`
        }
      },
      include: [
        {
          model: Specialite,
          as: "specialite",
          include: [
            {
              model: Categorie,
              as: "categorie"
            }
          ]
        }
      ]
    });

    res.json(artisans);

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// ===================================
// 📂 FILTRE PAR CATEGORIE
// ===================================
router.get("/categorie/:nom", async (req, res) => {
  try {
    const { nom } = req.params;

    const artisans = await Artisan.findAll({
      include: [
        {
          model: Specialite,
          as: "specialite",
          required: true,
          include: [
            {
              model: Categorie,
              as: "categorie",
              where: { nom },
              required: true
            }
          ]
        }
      ]
    });

    res.json(artisans);

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// ===================================
// 📄 LISTE COMPLETE DES ARTISANS
// ===================================
router.get("/", async (req, res) => {
  try {
    const artisans = await Artisan.findAll({
      include: [
        {
          model: Specialite,
          as: "specialite",
          include: [
            {
              model: Categorie,
              as: "categorie"
            }
          ]
        }
      ]
    });

    res.json(artisans);

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// ===================================
// 📄 DETAIL ARTISAN
// ===================================
router.get("/:id", async (req, res) => {
  try {
    const artisan = await Artisan.findByPk(req.params.id, {
      include: [
        {
          model: Specialite,
          as: "specialite",
          include: [
            {
              model: Categorie,
              as: "categorie"
            }
          ]
        }
      ]
    });

    if (!artisan) {
      return res.status(404).json({ message: "Artisan non trouvé" });
    }

    res.json(artisan);

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;

