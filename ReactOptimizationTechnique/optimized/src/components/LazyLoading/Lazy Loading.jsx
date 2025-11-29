import React, { Suspense, lazy } from "react";

// Lazy load the component
const HeavyComponent = lazy(() => import("./Components/HeavyComponent"));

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


// lazy(() => import("./HeavyComponent")) dynamically loads HeavyComponent only when needed.
// Suspense displays a fallback (Loading...) while loading the component.

