import React, { useState } from "react";

function AddItem({ addItem }) {
  //states
  const [movie, setMovie] = useState({
    title: "",
    genre: "action",
  });
  const [error, setError] = useState(false);

  //functions
  const reset = () => {
    setMovie({ title: "", genre: "action" });
  };
  const inputHandler = (e) => {
    e.target.value.length > 0 && setError(false);
    setMovie({ ...movie, title: e.target.value });
  };
  const submitHandler = (e) => {
    e.preventDefault();
    if (movie.title.length === 0) {
      setError(true);
    } else {
      addItem(movie);
      reset();
    }
  };

  return (
    <div className="flex flex-col gap-y-3 items-center justify-between">
      <form onSubmit={submitHandler}>
 <div>
        <p className="text-indigo-600">Title :</p>
        <div className="flex flex-col">
          <input
            className="border text-indigo-600 border-indigo-600 bg-white rounded p-1"
            type="text"
            value={movie.title}
            onChange={inputHandler}
          />
          {error ? (
            <span className="text-red-500 bg-red-100/70 rounded mt-2 px-1 pb-0.5 text-sm">
              enter your title's movie!
            </span>
          ) : (
            ""
          )}
        </div>
      </div>
      <div className="w-full">
        <p className="text-indigo-600">Genre : </p>
        <select
          value={movie.genre}
          className="w-full border border-indigo-600 text-indigo-600 bg-white rounded p-1"
          onChange={(e) => setMovie({ ...movie, genre: e.target.value })}
        >
          <option value="action">Action</option>
          <option value="drama">Drama</option>
          <option value="comedy">Comedy</option>
        </select>
      </div>

      <button
        className="w-full border-indigo-600 bg-indigo-500 hover:bg-indigo-300 text-white border rounded p-1 mt-3"
        
        type="submit"
      >
        Add
      </button>
      </form>
     
    </div>
  );
}

export default AddItem;
