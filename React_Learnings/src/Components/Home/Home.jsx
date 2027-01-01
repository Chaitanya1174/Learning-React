// 1. Import `Link` from react-router-dom.
//    We use <Link> instead of <a> because <a> reloads the whole webpage,
//    while <Link> switches components instantly without reloading.
import { Link } from "react-router-dom";

export default function Home() {
  return (
    // Outer container: dark background filling the full screen height
    <div className="min-h-screen p-8 h-screen w-full bg-[url('https://images.pexels.com/photos/30925664/pexels-photo-30925664.jpeg')] bg-cover bg-center bg-no-repeat">

      {/* Page Title */}
      <h1 className="mb-2 text-6xl font-bold  pb-4 text-white/80">React Learnings</h1>
      <p className="mb-8 text-white/95 ">
        Click any link below to open that component.
      </p>

      {/* Flex column to stack the links vertically with a gap between them */}
      <div className="flex max-w-md flex-col gap-4">
        {/* to="address" address word defined to the component in the main.jsx */}
        <Link to="Tailwindcss" className="bg-gray-50/40 bg- border-2 rounded-2xl pl-3 p-3 text-2xl hover:text-[calc(1em+20px)] hover:bg-gray-50/70 transition-[font-size] duration-150">

          <h2 className="font-semibold">
            Installing Tailwindcss
          </h2>
          <p className="text-sm">
            Installation guide for Tailwindcss
          </p>
          
        </Link>

        <Link to="FirstCounter" className="bg-gray-50/40 bg- border-2 rounded-2xl pl-3 p-3 text-2xl hover:text-[calc(1em+20px)] hover:bg-gray-50/70 transition-[font-size] duration-150">

          <h2 className="font-semibold">
            First Counter
          </h2>
          <p className="text-sm">
            Learning to use useState()
          </p>
        </Link>

        <Link to="TextNumCalc" className="bg-gray-50/40 bg- border-2 rounded-2xl pl-3 p-3 text-2xl hover:text-[calc(1em+20px)] hover:bg-gray-50/70 transition-[font-size] duration-150">

          <h2 className="font-semibold">
            Text length calculator
          </h2>
          <p className="text-sm">
            Practicing with input box and the text entered inside it
          </p>
        </Link>

        <Link to="PasswordGenerator" className="bg-gray-50/40 bg- border-2 rounded-2xl pl-3 p-3 text-2xl hover:text-[calc(1em+20px)] hover:bg-gray-50/70 transition-[font-size] duration-150">
          <h2 className="font-semibold">
            Password Generator project
          </h2>
          <p className="text-sm">
            A project for learning how to use useState(), useRef(), useEffect()
          </p>
          

        </Link>

        <Link to="RLayout" className="bg-gray-50/40 bg- border-2 rounded-2xl pl-3 p-3 text-2xl hover:text-[calc(1em+20px)] hover:bg-gray-50/70 transition-[font-size] duration-150">
          <h2 className="font-semibold">
            Navbar & Routing
          </h2>
          <p className="text-sm">
            Creating a simple website to learn creating Navbar and Routing
          </p>
          

        </Link>

      </div>
    </div>
  );
}