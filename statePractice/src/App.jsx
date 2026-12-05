import { useState } from "react";
import padsData from "./assets/pads";
import Pad from "./practice/pad";

export default function App() {
  const [pads, setPads] = useState(padsData);

  return (
    <main>
      <div className="pad-container">
        {pads.map(pad => <Pad key={pad.id} {...pad} />)}
      </div>
    </main>
  )
}
