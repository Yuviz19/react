
# useCallback

- it's a special hook in js, that lets us to memoize a function.
- eg.
  - let's say we have a function in react that does the same work and does not change,
  - unless it's dependency changes

- so we can memoize a function (cache it), so that we can avoid the function to be re-referenced again and again

```js
import { useState } from "react";

function App() {
  const [count, setCount] = useState(0);

  const handleClick = () => {
    console.log("Button clicked");
  };

  return (
    <>
      <p>{count}</p>
      <button onClick={() => setCount(count + 1)}>
        Increment
      </button>
      <button onClick={handleClick}>
        Click me
      </button>
    </>
  );
}
```
- here the function is re-referenced every time the button is clicked, and the whole app is re-rendered
- so we can avoid this with useCallback

```js
import { useState, useCallback } from "react";

function App() {
  const [count, setCount] = useState(0);

  const handleClick = useCallback(() => {
    console.log("Button clicked");
  }, []);

  return (
    <>
      <p>{count}</p>
      <button onClick={() => setCount(count + 1)}>
        Increment
      </button>
      <button onClick={handleClick}>
        Click me
      </button>
    </>
  );
}
```
- this too takes a dependency array to know when to re-initialize the function
