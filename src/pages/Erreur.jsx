import React from 'react';
import { Link } from 'react-router-dom';

const Erreur = () => {
  return (
    <div style={{ minHeight: '80vh', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: 20 }}>
      <h1>Page non trouvée (404)</h1>
      <p>La page que vous recherchez n'existe pas.</p>
      <Link to="/" style={{ marginTop: 12, padding: '8px 12px', background: '#007bff', color: '#fff', borderRadius: 6, textDecoration: 'none' }}>
        Retour à l'accueil
      </Link>
    </div>
  );
};

export default Erreur;