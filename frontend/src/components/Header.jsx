import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import Logo from "../assets/images/Logo.png";
import "../assets/css/header.css";

function Header() {
  const [categories, setCategories] = useState([]);
  const [search, setSearch] = useState("");
  const [open, setOpen] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    axios
      .get("https://trouve-ton-artisan-lk5z.onrender.com/api/artisans/categories")
      .then((res) => setCategories(res.data))
      .catch((err) => console.error(err));
  }, []);

  const handleSearch = (e) => {
    e.preventDefault();
    if (search.trim()) {
      navigate(`/search/${search}`);
      setSearch("");
      setOpen(false);
    }
  };

  return (
    <header className="header">
      <div className="header-container">
        <Link to="/">
          <img src={Logo} alt="Logo Trouve ton artisan" className="logo" />
        </Link>

        <button className="burger" onClick={() => setOpen(!open)}>
          ☰
        </button>

        <nav className={open ? "nav active" : "nav"}>
          {categories.map((cat) => (
            <Link
              key={cat.id}
              to={`/categorie/${cat.nom}`}
              onClick={() => setOpen(false)}
            >
              {cat.nom}
            </Link>
          ))}

          <form onSubmit={handleSearch} className="search-form">
            <input
              type="text"
              placeholder="Rechercher un artisan"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
            <button type="submit">OK</button>
          </form>
        </nav>
      </div>
    </header>
  );
}

export default Header;

