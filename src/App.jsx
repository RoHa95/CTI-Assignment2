import "./App.css";
import React, { useState } from "react";
import MovieList from "./components/MovieList";
import UserDashboard from "./components/UserDashboard";
import SummaryDetailes from "./components/SummaryDetailes";

function App() {
  //states
  const [allMovies, setAllMovies] = useState([]);
  const [filter, setFilter] = useState("all");

  //helper functions
  const addItem = ({ title, genre }) => {
    setAllMovies([
      ...allMovies,
      { id: Date.now(), title, genre, watched: false },
    ]);
  };

  const deleteItem = (id) => {
    setAllMovies(allMovies.filter((item) => item.id !== id));
  };

  const toggleWatched = (id) => {
    const newAllMovies = allMovies.map((item) =>
      item.id !== id ? item : { ...item, watched: !item.watched },
    );
    setAllMovies(newAllMovies);
  };

  const filteredMovies = allMovies.filter((item) => {
    if (filter == "watched") {
      return item.watched;
    }
    if (filter == "unwatched") {
      return !item.watched;
    } else {
      return true;
    }
  });
  return (
    <div className="max-w-4xl px-4 py-10 mx-auto flex flex-col items-center justify-center">
      <h2 className="text-2xl sm:text-3xl mb-10 font-bold">
        Movie Watchlist Manager
      </h2>
      <div className="flex flex-col-reverse sm:flex-row w-full items-start justify-between gap-y-4 sm:gap-x-4 ">
        <div className="w-full sm:w-2/3 bg-indigo-200 rounded-2xl p-4 pb-8">
          <MovieList
            deleteItem={deleteItem}
            toggleWatched={toggleWatched}
            filteredMovies={filteredMovies}
            setFilter={setFilter}
          />
        </div>
        <div className="w-full sm:w-1/3 bg-indigo-200 rounded-2xl p-4">
          <UserDashboard addItem={addItem} />
          <SummaryDetailes allMovies={allMovies} />
        </div>
      </div>
    </div>
  );
}

export default App;
