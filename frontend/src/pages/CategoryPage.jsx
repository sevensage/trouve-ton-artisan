import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import axios from "axios";
import { Helmet } from "react-helmet";
import ArtisanCard from "../components/ArtisanCard";

function CategoryPage() {
  const { nom } = useParams();
  const [artisans, setArtisans] = useState([]);

  useEffect(() => {
    axios
      .get(`https://trouve-ton-artisan-lk5z.onrender.com/api/artisans/categorie/${nom}`)
      .then((res) => setArtisans(res.data))
      .catch((err) => console.error(err));
  }, [nom]);

  return (
    <>
      <Helmet>
        <title>{nom} - Trouve ton artisan</title>
      </Helmet>

      <div className="container">
        <h1>{nom}</h1>

        <div className="grid">
          {artisans.map((artisan) => (
            <ArtisanCard key={artisan.id} artisan={artisan} />
          ))}
        </div>
      </div>
    </>
  );
}

export default CategoryPage;
