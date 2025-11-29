Debouncing is a technique used to delay the execution of a function until after a certain period of inactivity.

✅ Prevents unnecessary function calls when the event is triggered multiple times.
✅ Optimizes performance by reducing API calls, re-renders, and computations.
✅ Commonly used for search inputs, button clicks, and window resizing.

🔹 Example 1: Debouncing Search Input (React)
📌 Problem (Without Debouncing)
🔹 If the user types continuously, an API call is made on every keystroke.
🔹 This leads to unnecessary API calls and performance issues.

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
🔹 Problem: This fetches data on every keystroke, leading to unnecessary API calls.

🔹 Solution: Implementing Debouncing in React
📌 Using setTimeout() (Basic Approach)
import { useState, useEffect } from "react";

function SearchComponent() {
  const [query, setQuery] = useState("");
  const [debouncedQuery, setDebouncedQuery] = useState("");

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedQuery(query);
    }, 500); // Wait for 500ms after user stops typing

    return () => clearTimeout(timer); // Cleanup function
  }, [query]);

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
✅ Reduces API calls by waiting 500ms before fetching data.
✅ If the user types continuously, previous timers are cleared.
✅ Only fetches data when typing stops!

🔹 Example 2: Using a Custom useDebounce Hook
📌 Create a Reusable Debounce Hook
import { useState, useEffect } from "react";

function useDebounce(value, delay) {
  const [debouncedValue, setDebouncedValue] = useState(value);

  useEffect(() => {
    const handler = setTimeout(() => {
      setDebouncedValue(value);
    }, delay);

    return () => clearTimeout(handler);
  }, [value, delay]);

  return debouncedValue;
}
📌 Using useDebounce in a Component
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
✅ Reusability: Can be used for other debounced actions.
✅ Flexibility: Delay time is adjustable.

🔹 Example 3: Debouncing Button Clicks
📌 Prevent multiple clicks within a short time.

import { useState } from "react";

function DebouncedButton() {
  const [count, setCount] = useState(0);
  let timer;

  const handleClick = () => {
    clearTimeout(timer);
    timer = setTimeout(() => {
      setCount((prev) => prev + 1);
      console.log("Button clicked!");
    }, 500);
  };

  return (
    <div>
      <button onClick={handleClick}>Click Me</button>
      <p>Count: {count}</p>
    </div>
  );
}

export default DebouncedButton;
✅ Prevents multiple rapid clicks.

🔹 Example 4: Debouncing Window Resize Event
📌 Optimize performance when resizing the browser window.

import { useState, useEffect } from "react";

function WindowSize() {
  const [size, setSize] = useState(window.innerWidth);

  useEffect(() => {
    const handleResize = () => {
      console.log("Window resized to:", window.innerWidth);
      setSize(window.innerWidth);
    };

    const debouncedResize = debounce(handleResize, 500);

    window.addEventListener("resize", debouncedResize);

    return () => window.removeEventListener("resize", debouncedResize);
  }, []);

  function debounce(func, delay) {
    let timer;
    return (...args) => {
      clearTimeout(timer);
      timer = setTimeout(() => func(...args), delay);
    };
  }

  return <h2>Window Width: {size}px</h2>;
}

export default WindowSize;
✅ Reduces frequent re-renders when resizing the window.

🔹 When to Use Debouncing?
✅ Search inputs (avoid unnecessary API calls).
✅ Button clicks (prevent multiple clicks).
✅ Window resize events (reduce performance load).
✅ Scrolling events (optimize event handling).

🔹 Benefits of Debouncing
🚀 Improves performance by reducing redundant operations.
⚡ Prevents unnecessary re-renders in React components.
💡 Optimizes API calls for better efficiency.
📉 Enhances user experience by preventing lag.

🔹 Final Thoughts
✅ Use setTimeout() for basic debouncing.
✅ Create a useDebounce hook for reusable logic.
✅ Debounce expensive operations like API calls, clicks, and resizes.

🚀 Boost your React app’s performance using Debouncing today! 🔥