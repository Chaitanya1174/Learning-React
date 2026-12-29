import { useState } from "react";

function App() {
  const [text, setText] = useState("");
  function changes(event) {
    setText(event.target.value);
  }
  function reset() {
    setText("");
  }
  function upperCase(event) {
    setText(text.toUpperCase());
  }
  function lowerCase(event) {
    setText(text.toLowerCase());
  }
  function appending() {
    setText((prev)=>{console.log(prev); return prev})
  }
  return (
    <div>
      <input aria-label="text" 
        value = {text}
        onChange = {changes}
        />
      <div id="list">List is here:</div>
      <p data-testid="value">{text}</p>
      <p data-testid="length">{text.length}</p>
      <button onClick={reset}>reset</button>
      <button onClick={upperCase}>upper case</button>
      <button onClick={lowerCase}>lower case</button>
      <button onClick={appending}>console.log</button>
      
    </div>
  );
}
export default App