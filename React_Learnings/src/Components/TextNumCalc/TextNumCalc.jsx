import { useState } from "react";

function TextNumCalc() {
  const [text, setText] = useState("");

  function changes(event) {
    setText(event.target.value);
  }

  function reset() {
    setText("");
  }

  function upperCase() {
    setText(text.toUpperCase());
  }

  function lowerCase() {
    setText(text.toLowerCase());
  }

  function appending() {
    setText((prev) => {
      console.log(prev);
      return prev;
    });
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-gray-100 px-4">
      <div className="w-full max-w-md rounded-xl border border-gray-200 bg-white p-6 shadow-md">
        <input
          aria-label="text"
          value={text}
          onChange={changes}
          placeholder="Type something..."
          className="mb-4 w-full rounded-md border border-gray-300 px-3 py-2 text-sm text-gray-800 focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
        />

        <div id="list" className="mb-2 text-sm font-semibold text-gray-700">
          List is here:
        </div>

        <div className="mb-5 space-y-1 rounded-md bg-gray-50 p-3 text-sm text-gray-700">
          <p data-testid="value" className="min-h-5 break-words">
            {text}
          </p>
          <p data-testid="length" className="text-xs font-medium text-gray-500">
            {text.length}
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          <button
            onClick={reset}
            className="rounded-md bg-red-600 px-3 py-2 text-sm font-medium text-white transition hover:bg-red-700"
          >
            reset
          </button>
          <button
            onClick={upperCase}
            className="rounded-md bg-blue-600 px-3 py-2 text-sm font-medium text-white transition hover:bg-blue-700"
          >
            upper case
          </button>
          <button
            onClick={lowerCase}
            className="rounded-md bg-blue-600 px-3 py-2 text-sm font-medium text-white transition hover:bg-blue-700"
          >
            lower case
          </button>
          <button
            onClick={appending}
            className="rounded-md bg-gray-700 px-3 py-2 text-sm font-medium text-white transition hover:bg-gray-800"
          >
            console.log
          </button>
        </div>
      </div>
    </div>
  );
}

export default TextNumCalc;