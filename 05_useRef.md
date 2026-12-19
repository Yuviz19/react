# useRef

- it is a react hook that returns a mutable object with a .current property
- on change, it does not trigger a re-renders

- it's 2 main use cases

1. accessing DOM Nodes

```js
function InputFocus() {
  const inputRef = useRef(null);

  const handleClick = () => {
    inputRef.current.focus(); // directly access DOM
  };

  return (
    <>
      <input ref={inputRef} />
      <button onClick={handleClick}>Focus Input</button>
    </>
  );
}
```

- other functions for DOM nodes
  - .blur()
  - .select()
  - .scrollIntoView()

2. storing mutable values (whose states persists b/w re-renders)
  - eg. timers, previous values or counters

```js
function Timer() {
  const intervalRef = useRef(null);
  const [count, setCount] = useState(0);

  const start = () => {
    intervalRef.current = setInterval(() => {
      setCount(c => c + 1);
    }, 1000);
  };

  const stop = () => {
    clearInterval(intervalRef.current);
  };

  return (
    <>
      <p>{count}</p>
      <button onClick={start}>Start</button>
      <button onClick={stop}>Stop</button>
    </>
  );
}
```

- also something like (the value of render count stays)
```js
const renderCount = useRef(0);
renderCount.current += 1;
```

3. usefull for storing the values from the previous state

```js
const [count, setCount] = useState(0);
const previousCount = useRef();

useEffect(() => {
  previousCount.current = count;
}, [count]);
```

- this is only possible because react works in 2 states (render and commit phase)
  - render phase -> executes the component function and calculates the UI
  - commit phase -> applies necessary changes to the DOM
    - runs the effects later, according to scheduling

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
