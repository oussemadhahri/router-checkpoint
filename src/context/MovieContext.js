import React, { createContext, useContext, useState } from 'react';
import { moviesData } from '../moviesData';

// Créez le contexte
const MovieContext = createContext();

// Provider component
export const MoviesProvider = ({ children }) => {
  const [movies, setMovies] = useState(moviesData);
  const [searchTitle, setSearchTitle] = useState('');
  const [searchRate, setSearchRate] = useState(1);

  const movieAdd = (newMovie) => {
    setMovies([...movies, newMovie]);
  };

  return (
    <MovieContext.Provider value={{ movies, setMovies, searchTitle, setSearchTitle, searchRate, setSearchRate, movieAdd }}>
      {children}
    </MovieContext.Provider>
  );
};

// Hook personnalisé
export const useMovies = () => {
  const context = useContext(MovieContext);
  if (!context) {
    throw new Error('useMovies doit être utilisé avec MoviesProvider');
  }
  return context;
};