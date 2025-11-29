import { useState, useEffect } from "react";

function SearchComponent() {
  const [query, setQuery] = useState("");

  useEffect(() => {
    console.log("Fetching results for:", query);
    // Simulate an API call
  }, [query]); // Triggers on every keystroke (BAD!)

  return (
    <input
      type="text"
      placeholder="Search..."
      value={query}
      onChange={(e) => setQuery(e.target.value)}
    />
  );
}

export default SearchComponent;
