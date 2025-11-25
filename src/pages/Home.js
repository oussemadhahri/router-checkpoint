import React from 'react';

import AddMovie from '../components/AddMovie';
import MovieList from '../components/MovieList';
import FilterByTitle from '../components/FilterByTitle';
import FilterByRate from '../components/Rating';
import { useMovies } from '../context/MovieContext';

const Home = () => {
  const { movies, searchTitle, setSearchTitle, searchRate, setSearchRate, movieAdd } = useMovies();

  return (
    <div className="app">
      <h1>movie store</h1>
      <FilterByTitle searchTitle={searchTitle} setSearchTitle={setSearchTitle} />
      <div style={{ display: 'flex', justifyContent: 'center', margin: '16px 0' }}>
        <FilterByRate searchRate={searchRate} setSearchRate={setSearchRate} isRating={false} />
      </div>
      <AddMovie movieAdd={movieAdd} />
      <MovieList movies={movies} searchTitle={searchTitle} searchRate={searchRate} />
    </div>
  );
};

export default Home;