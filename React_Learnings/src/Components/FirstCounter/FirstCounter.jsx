import React from 'react'
import { useState } from 'react'; //* Import useState

function FirstCounter() {
  // * Syntax: let [variable,function] = useState(initial value)
  let [counter,setCounter] = useState(0)

  const addValue =()=>{ // function for counter incrementation
  
    // * Push value in the function
    setCounter(counter+1)
  }

  const removeValue = ()=>{
    setCounter(counter-1)
  }

  return (
    <>
      <h1>Learning React</h1>
      <h2>Counter Value {counter}</h2>

      {/* Using onClick to add or delete value of counter when the button is pressed */}
      <button onClick={addValue}>Add value</button>  
      <button onClick={removeValue}>Remove value</button>  
    </>
  )
}
export default FirstCounter