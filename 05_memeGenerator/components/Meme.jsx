export default function Meme(props) {
  return (
    <div className="meme">
      <img src={ props.src } alt="" />
      <span className="top">{ props.topText }</span>
      <span>{ props.bottomText }</span>
    </div>
  )
}
