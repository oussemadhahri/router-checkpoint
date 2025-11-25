import { Link } from 'react-router-dom';
import './MovieCard.css';
import { Rate } from 'antd';

const MovieCard = ({ movie }) => {
  return (
    <Link to={`/movie/${movie.id}`} style={{ textDecoration: 'none', color: 'inherit' }}>
      <div className="movie-card">
        {/* Image de la carte */}
        <img src={movie.posterUrl} alt={movie.title} />
        
        {/* Contenu texte */}
        <div className="movie-card-body">
          {/* Titre du film */}
          <h2 className="movie-title">{movie.title}</h2>
          
          {/* Description du film */}
          <p className="movie-description">{movie.description}</p>
          
          {/* Rating du film */}
          <div className="movie-rating">
            <Rate value={movie.rate} disabled />
          </div>
        </div>
      </div>
    </Link>
  );
};

export default MovieCard;