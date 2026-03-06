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
// 🛡 Sécurité headers
// ========================
app.use(helmet());

// ========================
// 🛡 Rate limit
// ========================
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 100,
  message: "Trop de requêtes, veuillez réessayer plus tard."
});

app.use(limiter);

// ========================
// 🛡 CORS (CORRIGÉ)
// ========================
const allowedOrigins = [
  "http://localhost:5173",
  "https://trouve-ton-artisan.vercel.app"
];

app.use(cors({
  origin: function (origin, callback) {

    // autorise les requêtes sans origin (Postman etc.)
    if (!origin) return callback(null, true);

    // localhost ou domaine principal
    if (allowedOrigins.includes(origin)) {
      return callback(null, true);
    }

    // autorise tous les sous-domaines vercel
    if (origin.endsWith(".vercel.app")) {
      return callback(null, true);
    }

    return callback(new Error("Not allowed by CORS"));
  },
  methods: ["GET", "POST"],
  allowedHeaders: ["Content-Type"],
  credentials: true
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
  res.send("API Trouve ton artisan OK");
});

// ========================
// PORT
// ========================
const PORT = process.env.PORT || 3001;

// ========================
// DATABASE
// ========================
db.sequelize.sync().then(() => {

  app.listen(PORT, () => {
    console.log(`🚀 Serveur lancé sur le port ${PORT}`);
  });

});

