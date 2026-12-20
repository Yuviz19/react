// import { useEffect, useState } from "react"
import { useLoaderData } from "react-router"

export default function Gitbub() {
  // const [gitData, setGitData] = useState({});
  // useEffect(() => {
  //   fetch("https://api.github.com/users/Yuviz19")
  //     .then(res => res.json())
  //     .then(data => setGitData(data))
  // })
  const gitData = useLoaderData();

  return (
    <>
      <div>Followers: { gitData.followers }</div>
      <img src={ gitData.avatar_url } alt="GitPicture"></img>
    </>
  )
}

export const gitLoader = async () =>  {
  const res = await fetch("https://api.github.com/users/Yuviz19");
  return res.json;
}
