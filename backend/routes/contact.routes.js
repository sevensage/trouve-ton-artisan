const express = require("express");
const router = express.Router();
const nodemailer = require("nodemailer");

router.post("/", async (req, res) => {

  const { nom, email, objet, message, destinataire } = req.body;

  try {

    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS,
      },
    });

    await transporter.sendMail({
      from: email,
      to: destinataire,
      subject: objet,
      text: `Message de ${nom} (${email}) : ${message}`,
    });

    res.json({ message: "Email envoyé avec succès" });

  } catch (error) {
    res.status(500).json({ error: error.message });
  }

});

module.exports = router;

