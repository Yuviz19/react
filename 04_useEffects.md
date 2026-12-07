# useEffect

- it is a react hook, that lets us synchronize the component with something outside of react
  - like api fetching, local storage stuff, timers, and socket connections

- useState manages the data that changes the UI 
- useEffect manages the side effects that happen because of some data changes or component re-rendering

```js
import { useEffect } from "react";

useEffect(() => {
  // Your side effect goes here
}, []);
```

- accepts 2 things, the callback function (what code to execute) and dependency array (tells when to execute that code)

- now there are 3 cases

1. no dependency array 
   - then the code runs everytime the component renders

```js 
function App() {
  const [count, setCount] = useState(0);

  useEffect(() => {
    console.log("Rendered!");
  });

  return (
    <button onClick={() => setCount(count + 1)}>
      {count}
    </button> );
}
```

- now the whenever the button is pressed, useEffect is launched

2. empty dependency array
  - this runs only when the component renders first time

3. with dependency array
  - the function now runs when
    - the component is first mounted
    - whenever the array changes

- WHAT GOES INSIDE THE ARRAY?
  - put any reactive data in the array
