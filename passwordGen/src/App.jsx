import { useState, useCallback, useEffect, useRef } from "react";

export default function App() {
  const [length, setLength] = useState(8);
  const [numbers, setNumbers] = useState(false);
  const [chars, setChars] = useState(false);
  const [password, setPassword] = useState("");

  // ref hook
  const passwordRef = useRef(null);

  const generatePassword = useCallback(() => {
    let pass = "";
    let str = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz";

    if (numbers) str += "0123456789";
    if (chars) str += "!@#$%^&*<>,.?/:;-_=+|";

    for (let i = 1; i <= length; i++){
      pass += str[Math.floor(Math.random() * str.length)];
    }

    setPassword(pass);
  }, [length, numbers, chars]);

  useEffect(() => {
    generatePassword()
  }, [generatePassword]);

  const copyPassword = useCallback(async () => {
    passwordRef.current.select();
    try {
      await navigator.clipboard.writeText(password);
      alert("Password Copied");
    } catch (err) {
      alert("Unable to copy text");
    }
  }, []);

  return (
    <main className="mainContainer">
      <h1>Password Generator</h1>
      <input type="text" ref={passwordRef} value={password} placeholder="Password" className="passInput" readOnly/>
      <button onClick={copyPassword}>Copy</button>

      <div className="inputFields">
        <div className="passLength">
          <label>Password Length: { length }</label>
          <input type="range" min={5} max={25} value={length} id="lengthInput" onChange={(e) => {
            setLength(e.target.value)
            setLength(e.target.value)
          }} />
        </div>
        <div className="numsAllowed">
          <label>Numbers: </label>
          <input type="checkbox" defaultChecked={ numbers } id="numberInput" onChange={() => {setNumbers(prev => !prev)}}/>
        </div>
        <div className="charsAllowed">
          <label>Characters: </label>
          <input type="checkbox" defaultChecked={ chars } id="charInput" onChange={() => {setChars(prev => !prev)}} />
        </div>
      </div>
    </main>
  )
}
