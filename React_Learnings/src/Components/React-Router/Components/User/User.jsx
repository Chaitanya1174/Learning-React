import React from 'react'
import { useParams } from 'react-router-dom'

function User() {
    const {userid} = useParams()
  return (
    <div className='p-2.5 ml-5 m-5 font-bold text-6xl text-black/70 '>
        User: {userid}
    </div>
  )
}

export default User
