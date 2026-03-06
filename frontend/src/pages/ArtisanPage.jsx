import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import axios from "axios";

function ArtisanPage() {
  const { id } = useParams();
  const [artisan, setArtisan] = useState(null);

  useEffect(() => {
    axios
      .get(`https://trouve-ton-artisan-lk5z.onrender.com/api/artisans/${id}`)
      .then((res) => setArtisan(res.data))
      .catch((err) => console.error(err));
  }, [id]);

  if (!artisan) return <p>Chargement...</p>;

  return (
    <div className="container">
      <h1>{artisan.nom}</h1>

      <p><strong>Note :</strong> {artisan.note}</p>
      <p><strong>Spécialité :</strong> {artisan.specialite?.nom}</p>
      <p><strong>Catégorie :</strong> {artisan.specialite?.categorie?.nom}</p>
      <p><strong>Ville :</strong> {artisan.ville}</p>
      <p>{artisan.a_propos}</p>

      <p>Email : {artisan.email}</p>
      {artisan.site_web && (
        <a href={artisan.site_web} target="_blank" rel="noreferrer">
          Site web
        </a>
      )}
    </div>
  );
}

export default ArtisanPage;

