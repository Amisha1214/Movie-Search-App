import { useState } from "react";

import "./App.css";

import Navbar from "./Components/Navbar/Navbar";
import Fire from "./assets/fire.png";
import Star from "./assets/star.png";
import Party from "./assets/partying-face.png";
import MovieList from "./Components/Movie_List/MovieList";

function App() {
  return (
    <>
      <div className="app">
        <Navbar />
        <MovieList type="popular" title="Popular" emoji={Fire} />
        <MovieList type="top_rated" title="Top Rated" emoji={Star} />
        <MovieList type="upcoming" title="Upcoming" emoji={Party} />
        <main></main>
      </div>
    </>
  );
}

export default App;
