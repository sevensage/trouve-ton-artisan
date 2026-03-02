import { Link } from "react-router-dom";
import "../assets/css/footer.css";

function Footer() {
  return (
    <footer>
      <div>
        <h4>Informations légales</h4>
        <p><Link to="/mentions-legales">Mentions légales</Link></p>
        <p><Link to="/donnees-personnelles">Données personnelles</Link></p>
        <p><Link to="/accessibilite">Accessibilité</Link></p>
        <p><Link to="/cookies">Cookies</Link></p>
      </div>

      <div>
        <h4>Contact - Antenne Lyon</h4>
        <p>101 cours Charlemagne</p>
        <p>CS 20033</p>
        <p>69269 LYON CEDEX 02</p>
        <p>France</p>
        <p>+33 (0)4 26 73 40 00</p>
      </div>
    </footer>
  );
}

export default Footer;

