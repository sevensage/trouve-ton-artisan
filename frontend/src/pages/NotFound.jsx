import { Helmet } from "react-helmet";

function NotFound() {

  return (
    <>
      <Helmet>
        <title>Page non trouvée - Trouve ton artisan</title>
        <meta
          name="description"
          content="La page demandée n'existe pas. Retournez à l'accueil pour trouver un artisan près de chez vous."
        />
      </Helmet>

      <div style={{
        textAlign: "center",
        padding: "100px",
      }}>
        <img
          src="/404.png"
          alt="Page non trouvée"
          style={{ width: "300px", marginBottom: "30px" }}
        />

        <h1>Page non trouvée</h1>
        <p>La page que vous recherchez n'existe pas.</p>
      </div>
    </>
  );
}

export default NotFound;

