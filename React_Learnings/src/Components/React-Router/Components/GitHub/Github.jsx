import React, { useEffect } from 'react'
import { useState } from 'react'
function Github() {

    const [data,setData] = useState([])

    useEffect(()=>{
        fetch('https://api.github.com/users/Chaitanya1174')
        .then(response => response.json())
        .then(data=>{
            console.log(data);
            setData(data)
        })
    },[])
  return (
    <div>
      <div className="mx-auto w-fit select-none rounded-lg bg-red-800/50 px-5 py-2.5 m-5 text-center text-5xl font-medium text-white shadow-sm transition hover:bg-red-800/70 active:scale-97">
        GitHub public repositories: {data.public_repos}
    <img src={data.avatar_url} alt="" className="mx-auto w-fit select-none rounded-lg bg-red-800/50 px-5 py-2.5 m-5 text-center text-5xl font-medium text-white shadow-sm transition hover:bg-red-800/70 active:scale-95"/>
</div>
    </div>
  )
}

export default Github
