import Meme from "./Meme.jsx";
import { useState, useEffect } from "react";

export default function Main() {
  const [meme, setMeme] = useState({
    topText: "",
    bottomText: "",
    imgUrl: "http://i.imgflip.com/1bij.jpg"
  });
  const [allMemes, setAllMemes] = useState([]);

  function getMemeImage() {
    const randomInd = Math.floor(Math.random() * allMemes.length);
    const memeObj = allMemes[randomInd];
    setMeme({ topText: "", bottomText: "", imgUrl: memeObj.url });
  }

  useEffect(() => {
    fetch("https://api.imgflip.com/get_memes")
      .then(res => res.json())
      .then(data => {
        setAllMemes(data.data.memes)
      })
  }, []);

  function handleChange(event) {
    const { value, name } = event.currentTarget;
    setMeme(prevState => {
      return {...prevState, [name]: value}
    });
  }

  return (
    <main>
      <div className="form">
        <label>Top Text
          <input
            type="text"
            placeholder="What now?"
            name="topText"
            onChange={handleChange}
          />
        </label>
        <label>Bottom Text
          <input
            type="text"
            placeholder="Walk into Mordor"
            onChange={handleChange}
            name="bottomText"
          />
        </label>
        <button onClick={getMemeImage}>Get a new meme image 🖼</button>
        <Meme src={meme.imgUrl} topText={meme.topText} bottomText={meme.bottomText} />
      </div>
    </main>
  )
}
