import { Link } from "react-router-dom";
import "../assets/css/pages.css";

function ArtisanCard({ artisan }) {
  if (!artisan) return null;

  const renderStars = (note) => {
    const rounded = Math.round(parseFloat(note));
    return "★".repeat(rounded) + "☆".repeat(5 - rounded);
  };

  return (
    <Link to={`/artisan/${artisan.id}`} className="card-link">
      <div className="artisan-card">

        <h3 className="card-title">{artisan.nom}</h3>

        <div className="card-rating">
          {renderStars(artisan.note)}{" "}
          <span className="note">{artisan.note}/5</span>
        </div>

        <p className="card-specialite">
          {artisan.specialite?.nom}
        </p>

        <p className="card-ville">
          📍 {artisan.ville}
        </p>

      </div>
    </Link>
  );
}

export default ArtisanCard;

