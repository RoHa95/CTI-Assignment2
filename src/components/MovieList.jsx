import React, { useState } from "react";
import MovieItem from "./MovieItem";

function MovieList({ filteredMovies, toggleWatched, setFilter, deleteItem }) {
  return (
    <div className="flex flex-col gap-y-3 pt-5">
      <div className="flex items-center">
        <span>Sort by : </span>
        <select
          onChange={(e) => setFilter(e.target.value)}
          className="border border-indigo-600 rounded ml-2 bg-indigo-50 text-indigo-600 "
          name="category"
        >
          <option value="all">All</option>
          <option value="watched">Watched</option>
          <option value="unwatched">Unwatched</option>
        </select>
      </div>
      {filteredMovies.length > 0 ? (
        filteredMovies.map((item) => (
          <MovieItem
            key={item.id}
            deleteItem={deleteItem}
            toggleWatched={toggleWatched}
            data={item}
          />
        ))
      ) : (
        <p className="text-indigo-600 font-bold italic text-xl">
          Create your personal favorite movies list — let’s go!
        </p>
      )}
    </div>
  );
}

export default MovieList;
