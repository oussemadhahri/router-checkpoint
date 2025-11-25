import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useMovies } from '../context/MovieContext';
import { Button } from 'react-bootstrap';

const toEmbedUrl = (url) => {
  if (!url) return '';
  const ytMatch = url.match(/(?:v=|\/youtu\.be\/)([A-Za-z0-9_-]+)/);
  if (ytMatch && ytMatch[1]) return `https://www.youtube.com/embed/${ytMatch[1]}`;
  if (url.includes('youtube.com/embed')) return url;
  return url;
};

const MovieDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { movies } = useMovies();

  const movie = movies.find(m => m.id === parseInt(id));
  if (!movie) return <div>Film non trouvé</div>;

  const embed = toEmbedUrl(movie.trailer);
  const isMp4 = movie.trailer && movie.trailer.toLowerCase().endsWith('.mp4');

  return (
    <div className="app" style={{ paddingBottom: 40 }}>
      <Button onClick={() => navigate('/')} style={{ marginBottom: 20 }}>
        ← Retour à l'accueil
      </Button>

      <div style={{ display: 'flex', gap: 80, alignItems: 'flex-start', flexWrap: 'wrap' }}>
        <img
          src={movie.posterUrl}
          alt={movie.title}
          style={{ width: 500, height: 520, objectFit: 'cover', borderRadius: 8 }}
        />
        <div style={{ maxWidth: 700 }}>
          <h1 style={{ marginTop: 0 }}>{movie.title}</h1>
          <p style={{ fontSize: 16, color: '#333' }}>{movie.description}</p>
          <p style={{ fontWeight: 600 }}>Note: {movie.rate}/5</p>
        </div>
      </div>

      {movie.trailer && (
        <div
          style={{
            marginTop: 30,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center'
          }}
        >
          <h2 style={{ marginBottom: 12 }}>Bande-annonce</h2>

          {/* wrapper with card-like styling */}
          <div
            style={{
              width: '100%',
              maxWidth: 980,
              background: '#fff',
              padding: 12,
              borderRadius: 12,
              boxShadow: '0 8px 30px rgba(0,0,0,0.08)',
              border: '1px solid rgba(0,0,0,0.06)'
            }}
          >
            {isMp4 ? (
              <div style={{ display: 'flex', justifyContent: 'center' }}>
                <video
                  controls
                  style={{ width: '100%', maxWidth: 940, borderRadius: 8, background: '#000' }}
                >
                  <source src={movie.trailer} type="video/mp4" />
                  Votre navigateur ne supporte pas la balise vidéo.
                </video>
              </div>
            ) : (
              <div style={{ position: 'relative', paddingTop: '56.25%', borderRadius: 8, overflow: 'hidden' }}>
                <iframe
                  src={embed}
                  title={movie.title}
                  style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', border: 0 }}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default MovieDetail;