import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import axios from "axios";
import ArtisanCard from "../components/ArtisanCard";

function SearchPage() {
  const { nom } = useParams();
  const [artisans, setArtisans] = useState([]);

  useEffect(() => {
    axios
      .get(`https://trouve-ton-artisan-lk5z.onrender.com/api/artisans/${nom}`)
      .then((res) => setArtisans(res.data))
      .catch((err) => console.error(err));
  }, [nom]);

  return (
    <div className="container">
      <h1>Résultats pour : {nom}</h1>

      <div className="grid">
        {artisans.map((artisan) => (
          <ArtisanCard key={artisan.id} artisan={artisan} />
        ))}
      </div>
    </div>
  );
}

export default SearchPage;

