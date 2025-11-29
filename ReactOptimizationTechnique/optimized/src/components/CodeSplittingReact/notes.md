What is Code Splitting?
Code Splitting is a technique that splits JavaScript code into smaller bundles and loads them on demand instead of loading the entire app at once.

✅ Improves performance by reducing the initial bundle size.
✅ Enhances user experience by loading only required code.
✅ Works well with Lazy Loading to load components dynamically.

🔹 How Code Splitting Works
📌 By default, React bundles everything into a single JavaScript file (bundle.js).
📌 Code Splitting breaks this into smaller chunks and loads them when needed.



🔹 Example 1: Code Splitting with React.lazy() and Suspense
You can use React.lazy() to load components only when required.

📌 Before Code Splitting (Everything Loads at Once)

import HeavyComponent from "./HeavyComponent";

function App() {
  return (
    <div>
      <h1>My React App</h1>
      <HeavyComponent />
    </div>
  );
}

export default App;
🔹 Problem: The entire HeavyComponent is included in the initial bundle, even if not needed immediately.




📌 After Code Splitting (Lazy Load HeavyComponent)

import React, { Suspense, lazy } from "react";

// Lazy load the component
const HeavyComponent = lazy(() => import("./HeavyComponent"));

function App() {
  return (
    <div>
      <h1>My React App</h1>
      {/* Show fallback until the component loads */}
      <Suspense fallback={<h2>Loading...</h2>}>
        <HeavyComponent />
      </Suspense>
    </div>
  );
}

export default App;
✅ HeavyComponent loads only when needed.
✅ Suspense provides a fallback (Loading...) until the component is loaded.

🔹 Example 2: Code Splitting Routes (React Router)
📌 You can split large pages into separate chunks using React Router.




📌 Before Code Splitting (Loads Everything)
import { BrowserRouter as Router, Route, Routes } from "react-router-dom";
import Home from "./Home";
import About from "./About";

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
      </Routes>
    </Router>
  );
}

export default App;
🔹 Problem: Both Home and About components load even if the user never visits them.



📌 After Code Splitting (Lazy Loading Routes)
import React, { Suspense, lazy } from "react";
import { BrowserRouter as Router, Route, Routes } from "react-router-dom";

// Lazy load the components
const Home = lazy(() => import("./Home"));
const About = lazy(() => import("./About"));

function App() {
  return (
    <Router>
      <Suspense fallback={<h2>Loading...</h2>}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
        </Routes>
      </Suspense>
    </Router>
  );
}

export default App;
✅ Each route loads only when the user navigates to it.
✅ Reduces initial bundle size for faster page loading.

🔹 Example 3: Code Splitting with import() (Dynamic Importing)
📌 Use import() to load functions or components dynamically.



📌 Before Code Splitting (Everything Loads in One File)

import { calculateHeavyTask } from "./utils";

function App() {
  return (
    <div>
      <h1>My React App</h1>
      <button onClick={() => alert(calculateHeavyTask())}>
        Run Heavy Task
      </button>
    </div>
  );
}

export default App;
🔹 Problem: calculateHeavyTask() is included in the initial bundle, even if the button is never clicked.



📌 After Code Splitting (Dynamic Importing)
function App() {
  const handleClick = async () => {
    const { calculateHeavyTask } = await import("./utils"); // Load only when clicked
    alert(calculateHeavyTask());
  };

  return (
    <div>
      <h1>My React App</h1>
      <button onClick={handleClick}>Run Heavy Task</button>
    </div>
  );
}

export default App;
✅ calculateHeavyTask() loads only when needed.
✅ Reduces unnecessary initial load.

🔹 Code Splitting in Webpack
Webpack automatically splits the code using dynamic imports (import()).
By default, Webpack generates separate files (chunks) for lazily loaded components.



📌 You can enable code splitting manually in Webpack config:
module.exports = {
  optimization: {
    splitChunks: {
      chunks: "all",
    },
  },
};
✅ This ensures that repeated code (e.g., third-party libraries) is split into separate chunks.

🔹 When to Use Code Splitting?
✅ Large components (e.g., charts, dashboards, modals).
✅ Routes (e.g., separate pages in SPAs).
✅ Expensive calculations (e.g., heavy computations).
✅ Third-party libraries (e.g., loading a library only when needed).

🔹 Benefits of Code Splitting
🚀 Improves page speed by reducing the initial bundle size.
📉 Loads code only when needed (on demand).
⚡ Faster loading on mobile by downloading only necessary files.
💡 Better user experience by reducing unnecessary scripts.

🔹 Final Thoughts
✅ Use React.lazy() for lazy loading components.
✅ Split routes using React Router + Suspense.
✅ Dynamically import functions to optimize performance.
✅ Enable Webpack code splitting for better resource management.

🚀 Boost your React app’s performance using Code Splitting today! 🔥