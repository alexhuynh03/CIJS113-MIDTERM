import React, { useState } from 'react';
import Header from './components/Header';
import Banner from './components/Banner';
import MovieList from './components/MovieList';
import { moviesData } from './data/movie';
import './App.css';

function App() {
  // 2.1 Sử dụng State để lưu trữ bộ phim đang được chọn
  const [selectedMovie, setSelectedMovie] = useState(moviesData[0]);

  // Hàm xử lý sự kiện click vào tập phim
  const handleSelectMovie = (movie) => {
    setSelectedMovie(movie);
  };

  return (
    <div className="app-container">
      <Header />
      {/* 2.2 Truyền State & Props xuống Banner */}
      <Banner movie={selectedMovie} />
      {/* Truyền callback function và dữ liệu danh sách xuống MovieList */}
      <MovieList movies={moviesData} onSelectMovie={handleSelectMovie} />
    </div>
  );
}

export default App;