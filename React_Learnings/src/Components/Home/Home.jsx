// 1. Import `Link` from react-router-dom.
//    We use <Link> instead of <a> because <a> reloads the whole webpage,
//    while <Link> switches components instantly without reloading.
import { Link } from "react-router-dom";

export default function Home() {
  return (
    // Outer container: dark background filling the full screen height
    <div className="min-h-screen bg-gray-900 p-8 text-white">
      
      {/* Page Title */}
      <h1 className="mb-2 text-3xl font-bold">React Learnings</h1>
      <p className="mb-8 text-gray-400">
        Click any link below to open that component.
      </p>

      {/* Flex column to stack the links vertically with a gap between them */}
      <div className="flex max-w-md flex-col gap-4">

        {/* to="address" address word defined to the component in the main.jsx */}
        <Link to="Tailwindcss">

          <h2 className="text-lg font-semibold text-blue-400">
            Installing Tailwindcss
          </h2>
          <p className="text-sm text-gray-400">
            Installation guide for Tailwindcss
          </p>
          
        </Link>

        <Link to="FirstCounter">

          <h2 className="text-lg font-semibold text-blue-400">
            First Counter
          </h2>
          <p className="text-sm text-gray-400">
            Learning to use useState()
          </p>
        </Link>

        <Link to="TextNumCalc">

          <h2 className="text-lg font-semibold text-blue-400">
            Text length calculator
          </h2>
          <p className="text-sm text-gray-400">
            Practicing with input box and the text entered inside it
          </p>
        </Link>

        <Link to="PasswordGenerator">
        
          <h2 className="text-lg font-semibold text-blue-400">
            Password Generator project
          </h2>
          <p className="text-sm text-gray-400">
            A project for learning how to use useState(), useRef(), useEffect()
          </p>
        </Link>

      </div>
    </div>
  );
}