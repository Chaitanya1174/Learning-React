import { useState,useCallback,useEffect,useRef } from 'react';
import React from 'react';
import './App.css'

function App() {

  const [length, setLength] = useState(8);
  const [numAllow, setNumAllow] = useState(false);
  const [charAllow, setCharAllow] = useState(false);
  const [password, setPassword] = useState("");

  // TODO: understand useRef()
  const passwordRef = useRef(null)

  //TODO: understand useCallback()

  const copyPasswordToClipboard = useCallback(()=>{
    passwordRef.current?.select()
    window.navigator.clipboard.writeText(password)
    alert("copied to clipboard")
  },[password])

  const passwordGenerator = useCallback(()=>{
    let pass = ""
    let str = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz"

    if (numAllow) str += "0123456789"
    if (charAllow) str += "!@#$%^&*()_+*^%$##$&*("

    for (let i=1; i<=length; i++){

        let char = Math.floor(Math.random()*str.length+1)
        pass += str.charAt(char)
    }

    setPassword(pass)

  },[length,numAllow,charAllow,setPassword])

//* useEffect
// takes a function that executes whenever changes get detected in the dependencies

// Syntax: useEffect(()=>{function to be executed},[dependencies for execution])
  useEffect(()=>{passwordGenerator()},[length,numAllow,charAllow,passwordGenerator])

  return (
    <>
    <div className='text-white w-full max-w-md mx-auto shadow-md rounded-lg px-4 my-8 text-orage-500 bg-red-800'>

      <div className='flex shadow rounded-lg overflow-hidden mb-4'>Password Generator</div>

      <input 
        type="text" 
        value={password }
        className='outline-2 w-full py-1 px-3 mb-5 rounded-lg bg-white text-black'
        placeholder='password'
        readOnly
        // used useRef() here
        ref={passwordRef}
      />

      <button className='outline-none bg-green-500 text-white px-3 py-0.5 shrink-0 cursor-pointer border-2 rounded-lg '
      onClick={copyPasswordToClipboard}
      >Copy</button>

      <div className='flex text-sm gap-x-1 m-2'>
          <div className='flex items-center gap-x-1'>
            <input 
            type="range"
            min={6}
            max={100}
            value={length}
            className='cursor-pointer'
            onChange={(e)=>{setLength(e.target.value)}}
            />
            <label>Length:{length}</label>
          </div>

          <input 
            type="checkbox"
            defaultChecked={numAllow}
            id="numberInput"
            onChange={()=>{
              setNumAllow((prev)=>!prev);
            }}
            />
            <label htmlFor="characterInput">Numbers</label>

          <input
            type="checkbox"
            defaultChecked={charAllow}
            id="charInput"
            onChange={()=>{
              setCharAllow((prev)=>!prev);
            }}
            />
            <label htmlFor="characterInput">Characters</label>
        </div>
        
      </div>
    </>
  )
}

export default App
