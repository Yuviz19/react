import { useState } from "react"

export default function Pad(props) {
  const [padState, setPadState] = useState(props.on);
  function toggleState() {
    setPadState(prevState => !prevState);
  }

  return (
    <>
      <button className={ padState ? "on" : undefined } style={{
        backgroundColor: props.color
      }} onClick={toggleState}></button>
    </>
  )
}
