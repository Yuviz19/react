import { useState } from "react";
import { useEffect } from "react";

export default function StarWars() {
  const [starWarsData, setStarWarsData] = useState(null);
  const [count, setCount] = useState(1);

  function handleCount() {
    setCount(prevCount => prevCount + 1);
  }

  useEffect(() => {
    fetch(`https://swapi.dev/api/people/${count}`)
      .then(res => res.json())
      .then(data => setStarWarsData(data))
  }, [count]);

  return (
    <>
      <span>Current Count: { count }</span>
      <br />
      <button onClick={handleCount}>Next</button>

      <pre>{ JSON.stringify(starWarsData, null, 2) }</pre>
    </>
  )
}
