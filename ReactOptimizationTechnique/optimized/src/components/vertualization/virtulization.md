📌 What is Virtualization in React?
Virtualization is a technique used to render only visible items in a large list instead of rendering everything at once. This improves performance by reducing DOM size and memory usage.
🔹 Problem Without Virtualization
Imagine you have 10,000 items in a list. If you render all of them at once:
The DOM becomes heavy, slowing down the browser.
Scrolling lags due to unnecessary rendering.
Memory usage increases, impacting performance.
✅ Solution: Render only the items currently visible in the viewport using virtualization.
🔹 How Virtualization Works
Instead of rendering all elements, virtualization:
Calculates the visible items based on scroll position.
Renders only those items, replacing old ones dynamically.
Reuses DOM elements, improving performance.

#Large List Without Virtualization (Inefficient)

const ListWithoutVirtualization = () => {
  const items = Array.from({ length: 10000 }, (_, i) => `Item ${i}`);
  
  return (
    <div>
      {items.map(item => (
        <div key={item}>{item}</div>
      ))}
    </div>
  );
};


When to Use Virtualization?
✅ When rendering long lists (e.g., chat apps, comments, data tables).
✅ When optimizing scroll performance (e.g., dashboards).
✅ When improving mobile app rendering efficiency.


USED TWO CODE DIFF LIBERARY..
2nd IS  Virtualized List with Infinite Scrolling (react-virtualized)