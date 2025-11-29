import useDebounce from "./component/debounceHook";
import { useEffect, useState } from "react";
function SearchComponent() {
    const [query, setQuery] = useState("");
    const debouncedQuery = useDebounce(query, 500);
  
    useEffect(() => {
      if (debouncedQuery) {
        console.log("Fetching results for:", debouncedQuery);
        // Simulate API call
      }
    }, [debouncedQuery]);
  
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
  