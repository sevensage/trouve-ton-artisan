import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import axios from "axios";
import { Helmet } from "react-helmet";
import "../assets/css/pages.css";
import defaultImage from "../assets/images/default-artisan.jpg";

function ArtisanDetail() {
  const { id } = useParams();
  const [artisan, setArtisan] = useState(null);
  const [form, setForm] = useState({
    nom: "",
    email: "",
    objet: "",
    message: ""
  });
  const [status, setStatus] = useState("");

  useEffect(() => {
    axios
      .get(`https://trouve-ton-artisan-lk5z.onrender.com/api/artisans/${id}`)
      .then((res) => setArtisan(res.data))
      .catch((err) => console.error(err));
  }, [id]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post(
        `https://trouve-ton-artisan-lk5z.onrender.com/api/artisans/${id}/contact`,
        form
      );
      setStatus("Message envoyé avec succès !");
      setForm({ nom: "", email: "", objet: "", message: "" });
    } catch (error) {
      setStatus("Erreur lors de l'envoi du message.");
    }
  };

  if (!artisan) return <p className="container">Chargement...</p>;

  const renderStars = (note) => {
    const rounded = Math.round(parseFloat(note));
    return "★".repeat(rounded) + "☆".repeat(5 - rounded);
  };

  return (
    <>
      <Helmet>
        <title>{artisan.nom} - Trouve ton artisan</title>
        <meta name="description" content={`Contactez ${artisan.nom}, artisan qualifié à ${artisan.ville}.`} />
      </Helmet>

      <div className="container artisan-detail">

        <h1>{artisan.nom}</h1>

        <img
          src={artisan.image || defaultImage}
          alt={artisan.nom}
          className="artisan-image"
        />

        <div className="artisan-info">

          <p className="detail-rating">
            {renderStars(artisan.note)} ({artisan.note}/5)
          </p>

          <p><strong>Spécialité :</strong> {artisan.specialite?.nom}</p>

          <p><strong>Catégorie :</strong> {artisan.specialite?.categorie?.nom}</p>

          <p><strong>Localisation :</strong> {artisan.ville}</p>

          {artisan.site_web && (
            <p>
              <strong>Site web :</strong>{" "}
              <a href={artisan.site_web} target="_blank" rel="noreferrer">
                {artisan.site_web}
              </a>
            </p>
          )}

          <div className="a-propos">
            <h3>À propos</h3>
            <p>{artisan.a_propos}</p>
          </div>

        </div>

        <div className="contact-form-section">
          <h3>Contacter cet artisan</h3>

          <form onSubmit={handleSubmit} className="contact-form">

            <input
              type="text"
              name="nom"
              placeholder="Votre nom"
              value={form.nom}
              onChange={handleChange}
              required
            />

            <input
              type="email"
              name="email"
              placeholder="Votre email"
              value={form.email}
              onChange={handleChange}
              required
            />

            <input
              type="text"
              name="objet"
              placeholder="Objet"
              value={form.objet}
              onChange={handleChange}
              required
            />

            <textarea
              name="message"
              placeholder="Votre message"
              rows="5"
              value={form.message}
              onChange={handleChange}
              required
            ></textarea>

            <button type="submit">Envoyer</button>

          </form>

          {status && <p className="status">{status}</p>}

        </div>

      </div>
    </>
  );
}

export default ArtisanDetail;

