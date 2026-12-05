import { useState } from "react";
import Head from "./practice/state1";
import Main from "./practice/state2";

export default function App() {
  const [userName, setUserName] = useState("Harry");
  // to demonstrate the props passing in the react among the parents and the child elements

  return (
    <main>
      <Head name={ userName } />
      <Main name={ userName } />
    </main>
  )
}
