require("dotenv").config();

const express = require("express");
const cors = require("cors");
const helmet = require("helmet");
const rateLimit = require("express-rate-limit");

const db = require("./models");

const categorieRoutes = require("./routes/categorie.routes");
const artisanRoutes = require("./routes/artisans");
const specialiteRoutes = require("./routes/specialite.routes");

const app = express();

// ========================
// 🛡 SECURITE HEADERS
// ========================
app.use(helmet());

// ========================
// 🛡 RATE LIMIT
// ========================
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 100,
  message: "Trop de requêtes, veuillez réessayer plus tard."
});

app.use(limiter);

// ========================
// 🛡 CORS
// ========================
app.use(cors({
  origin: [
    "http://localhost:5173",
    "https://trouve-ton-artisan.vercel.app"
  ],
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
// ROUTE TEST
// ========================
app.get("/", (req, res) => {
  res.send("API Trouve Ton Artisan OK");
});

// ========================
const PORT = process.env.PORT || 3001;

// ========================
// DB + SERVER START
// ========================
db.sequelize.sync().then(() => {

  app.listen(PORT, () => {
    console.log(`🚀 Serveur lancé sur http://localhost:${PORT}`);
  });

});

