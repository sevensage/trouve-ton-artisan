require("dotenv").config();
const express = require("express");
const cors = require("cors");
const helmet = require("helmet");
const rateLimit = require("express-rate-limit");

const db = require("./models");

const categorieRoutes = require("./routes/categorie.routes");
const artisanRoutes = require("./routes/artisan.routes");
const specialiteRoutes = require("./routes/specialite.routes");

const app = express();

// ========================
// 🛡 HELMET (sécurité headers)
// ========================
app.use(helmet());

// ========================
// 🛡 RATE LIMITING
// ========================
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 100, // 100 requêtes max par IP
  message: "Trop de requêtes, veuillez réessayer plus tard."
});

app.use(limiter);

// ========================
// 🛡 CORS sécurisé
// ========================
app.use(cors({
  origin: "http://localhost:5173",
  methods: ["GET", "POST"],
  allowedHeaders: ["Content-Type"]
}));

// ========================
app.use(express.json());

// ========================
// ROUTES API
// ========================
app.use("/api/categories", categorieRoutes);
app.use("/api/artisans", artisanRoutes);
app.use("/api/specialites", specialiteRoutes);

// ========================
// ROUTE TEST (optionnel debug)
// ========================
app.get("/test", (req, res) => {
  res.send("SERVEUR OK");
});

// ========================
const PORT = process.env.PORT || 3001;

db.sequelize.sync().then(() => {
  app.listen(PORT, () => {
    console.log(`🚀 Serveur lancé sur http://localhost:${PORT}`);
  });
});

