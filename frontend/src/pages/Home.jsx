import { useEffect, useState } from "react";
import axios from "axios";
import { Helmet } from "react-helmet";
import ArtisanCard from "../components/ArtisanCard";

function Home() {
  const [topArtisans, setTopArtisans] = useState([]);

  useEffect(() => {
    axios
      .get("https://trouve-ton-artisan-lk5z.onrender.com/api/artisans")
      .then((res) => {
        const top = res.data
          .filter((a) => a.top === true)
          .slice(0, 3);

        setTopArtisans(top);
      })
      .catch((err) => console.error("Erreur API :", err));
  }, []);

  return (
    <>
      <Helmet>
        <title>Trouve ton artisan - Accueil</title>
        <meta
          name="description"
          content="Trouvez facilement un artisan qualifié près de chez vous."
        />
      </Helmet>

      <div className="container">
        <h2>Comment trouver mon artisan ?</h2>

        <div className="how-box">
          <p><strong>1.</strong> Choisir la catégorie.</p>
          <p><strong>2.</strong> Choisir un artisan.</p>
          <p><strong>3.</strong> Le contacter.</p>
          <p><strong>4.</strong> Réponse sous 48h.</p>
        </div>

        <h2>Artisans du mois</h2>

        <div className="grid">
          {topArtisans.map((artisan) => (
            <ArtisanCard key={artisan.id} artisan={artisan} />
          ))}
        </div>
      </div>
    </>
  );
}

export default Home;
