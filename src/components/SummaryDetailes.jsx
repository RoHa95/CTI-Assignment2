import React from "react";

function SummaryDetailes({ allMovies }) {
  const watchedCount = allMovies.filter((item) => item.watched).length;
  const total = allMovies.length;
  const unwatchedCount = total - watchedCount;

  return (
    <div className="pt-4 gap-y-1 flex flex-col">
      <div className="text-indigo-600 flex items-center justify-between font-bold">
        Total Movies :{" "}
        <span className="text-indigo-600 ml-2 px-2 rounded-lg bg-indigo-50">
          {total}
        </span>
      </div>
      <div className="text-indigo-600 flex items-center justify-between font-bold">
        Watched Count :{" "}
        <span className="text-indigo-600 ml-2 px-2 rounded-lg bg-indigo-50">
          {watchedCount}
        </span>
      </div>
      <div className="text-indigo-600 flex items-center justify-between font-bold">
        Unwatched Count :{" "}
        <span className="text-indigo-600 ml-2 px-2 rounded-lg bg-indigo-50">
          {unwatchedCount}
        </span>
      </div>
      <div>
        {(unwatchedCount === 0) & (total > 0) ? (
          <p>You’ve watched all your movies — add a new one</p>
        ) : (
         unwatchedCount > 0 && ( <p>You still have {unwatchedCount} movies left to watch </p>)
        )}
      </div>
    </div>
  );
}

export default SummaryDetailes;
