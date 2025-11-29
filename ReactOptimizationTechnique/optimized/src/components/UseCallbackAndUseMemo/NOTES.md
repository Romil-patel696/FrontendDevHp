useCallback:
Memoizes functions.
Returns the same function instance if the dependencies haven't changed.
Useful when passing callbacks to child components to prevent unnecessary re-renders.

useMemo:
Memoizes values (e.g., computed values, objects, arrays).
Returns the same value if the dependencies haven't changed.
Useful for expensive calculations or when you want to avoid recomputing a value on every render.


Feature    
useCallback
What it memoizes?
FunctionS
Return Value ?
A memoized function	
Use Case
Preventing re-creation of functions
Performance Impact
Reduces re-renders in child components


useMeo
What it memoizes?
Values (e.g., objects, arrays, numbers)
Return Value ?
A memoized value
Use Case
Preventing re-calculation of values
Performance Impact
Reduces expensive computations