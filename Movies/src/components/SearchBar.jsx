import { useState } from "react";

function SearchBar({ onSearch }) {

  const [input, setInput] = useState("");

  const handleSubmit = () => {
    onSearch(input);
  };

  //search bar component to search movie by name
  return (
    <div className="searchBar">

      <input
        type="text"
        placeholder="Search movie title..."
        value={input}
        onChange={(e) => setInput(e.target.value)}
      />

      <button onClick={handleSubmit}>
        Search
      </button>

    </div>
  );
}

export default SearchBar;