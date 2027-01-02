import { useState, useCallback, useEffect, useRef } from 'react';
import React from 'react';

function PasswordGenerator() {
  //* useState
  // Stores values that change over time. Whenever a setter (like setLength) is called,
  // React re-renders the UI to show the updated value.
  const [length, setLength] = useState(8);
  const [numAllow, setNumAllow] = useState(false);
  const [charAllow, setCharAllow] = useState(false);
  const [password, setPassword] = useState("");

  // TODO: understand useRef()
  //* useRef
  // Gives you a direct "remote control" to a real DOM element (here, the password <input>).
  // Unlike useState, changing a ref does NOT trigger a re-render.
  // Syntax: const refName = useRef(initialValue)
  const passwordRef = useRef(null)

  //TODO: understand useCallback()
  //* useCallback
  // Saves (memoizes) a function in memory so React doesn't recreate it on every re-render.
  // It only creates a new version of the function when a value in [dependencies] changes.
  // Syntax: useCallback(() => { function body }, [dependencies])
  const copyPasswordToClipboard = useCallback(() => {
    // here, ?.select() highlights the text inside the <input> box for visual feedback
    // The "?" (optional chaining) safely does nothing if passwordRef.current is null
    passwordRef.current?.select()
    // Writes the password string directly to the user's clipboard
    window.navigator.clipboard.writeText(password)
    alert("copied to clipboard")
  }, [password]) // Re-creates this function only when `password` changes

  const passwordGenerator = useCallback(() => {
    let pass = ""
    let str = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz"

    if (numAllow) str += "0123456789"
    if (charAllow) str += "!@#$%^&*()_+*^%$##$&*("

    for (let i = 1; i <= length; i++) {
      let char = Math.floor(Math.random() * str.length)
      pass += str.charAt(char)
    }

    setPassword(pass)

  }, [length, numAllow, charAllow, setPassword]) // Re-creates only when rules change

//* useEffect
// takes a function that executes whenever changes get detected in the dependencies

// Syntax: useEffect(()=>{function to be executed},[dependencies for execution])
  useEffect(() => {
    passwordGenerator()
  }, [length, numAllow, charAllow, passwordGenerator])

  return (
    <div className='w-full max-w-md mx-auto shadow-md rounded-lg px-4 py-4 my-8 text-white bg-red-800'>

      <h1 className='text-center text-xl font-bold mb-4'>Password Generator</h1>

      {/* Row 1: Password display + Copy button side by side */}
      <div className='flex shadow rounded-lg overflow-hidden mb-4 gap-2'>
        <input
          type="text"
          value={password}
          className='outline-none w-full py-1 px-3 rounded-lg bg-white text-black'
          placeholder='password'
          readOnly
          // used useRef() here — connects this DOM <input> to passwordRef.current
          ref={passwordRef}
        />

        <button
          className='outline-none bg-green-500 text-white px-3 py-1 shrink-0 cursor-pointer border-2 rounded-lg'
          onClick={copyPasswordToClipboard}
        >
          Copy
        </button>
      </div>

      {/* Row 2: Controls (Slider + Checkboxes) */}
      <div className='flex flex-wrap text-sm gap-x-4 gap-y-2'>

        {/* Length Slider */}
        <div className='flex items-center gap-x-1'>
          <input
            type="range"
            min={6}
            max={100}
            value={length}
            className='cursor-pointer'
            // e.target.value is a string, Number() keeps length as a clean number
            onChange={(e) => setLength(Number(e.target.value))}
          />
          <label>Length: {length}</label>
        </div>

        {/* Numbers Checkbox */}
        <div className='flex items-center gap-x-1'>
          <input
            type="checkbox"
            checked={numAllow}
            id="numberInput"
            // Updater function (prev => !prev) flips true to false and vice versa
            onChange={() => setNumAllow((prev) => !prev)}
          />
          {/* htmlFor matches the input's id so clicking the text also toggles the box */}
          <label htmlFor="numberInput">Numbers</label>
        </div>

        {/* Characters Checkbox */}
        <div className='flex items-center gap-x-1'>
          <input
            type="checkbox"
            checked={charAllow}
            id="charInput"
            onChange={() => setCharAllow((prev) => !prev)}
          />
          <label htmlFor="charInput">Characters</label>
        </div>

      </div>
    </div>
  )
}

export default PasswordGenerator