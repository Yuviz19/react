import { useState } from "react";
import padsData from "./assets/pads";
import Pad from "./practice/pad";

export default function App() {
  const [pads, setPads] = useState(padsData);

  function handleToggle(id) {
    // get the array element with the same id and then toggle its on value
    setPads(prevPads => {
      return prevPads.map((pad) => {
        if (pad.id === id) {
          return {...pad, on: !pad.on}
        }

        return pad
      })
    })
  }

  return (
    <main>
      <div className="pad-container">
        {pads.map(pad => <Pad key={pad.id} id={pad.id} {...pad} toggle={handleToggle} />)}
      </div>
    </main>
  )
}
