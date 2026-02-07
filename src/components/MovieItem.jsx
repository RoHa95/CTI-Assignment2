import React from "react";

function MovieItem({ data, deleteItem, toggleWatched }) {
  const { id, title, genre, watched } = data;

  return (
    <div className="flex items-center justify-between w-full border border-indigo-600 text-indigo-600 hover:bg-indigo-100 bg-white p-2 rounded ">
      <p>
        Title : <span className="font-bold text-gray-800">{title}</span>
      </p>
      <p>
        Genre : <span className="font-bold text-gray-800">{genre}</span>
      </p>
      <div>
        Status :{" "}
        {watched ? (
          <span
            onClick={() => toggleWatched(id)}
            className="text-green-500 bg-green-100 rounded px-1 pb-0.5 cursor-pointer hover:text-green-100 hover:bg-green-500"
          >
            Watched
          </span>
        ) : (
          <span
            onClick={() => toggleWatched(id)}
            className="text-gray-100 bg-gray-500 rounded px-1 pb-0.5 cursor-pointer hover:text-gray-500 hover:bg-gray-100"
          >
            Unwatched
          </span>
        )}
      </div>
      <div
        onClick={() => deleteItem(id)}
        className="text-red-600 bg-red-100 px-1 pb-0.5 cursor-pointer hover:bg-red-600 hover:text-red-200 rounded"
      >
        delete
      </div>
    </div>
  );
}

export default MovieItem;
