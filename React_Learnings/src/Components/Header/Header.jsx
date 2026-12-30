// Link: switches pages instantly without reloading (good for logos/brand titles)
// NavLink: same as Link, but knows if its URL is active so you can highlight it
import { Link, NavLink } from "react-router-dom";

export default function Header() {
  // Reusable helper to keep active/inactive link styles clean
  const navLinkClass = ({ isActive }) =>
    isActive
      ? "rounded-md bg-blue-600 px-3 py-1.5 text-sm font-medium text-white"
      : "rounded-md px-3 py-1.5 text-sm font-medium text-gray-300 transition hover:bg-gray-800 hover:text-white";

  return (
    <header className="sticky top-0 z-10 border-b border-gray-800 bg-gray-900/95 backdrop-blur">
      <div className="mx-auto flex max-w-4xl items-center justify-between px-6 py-4">
        
        {/* Brand / Logo — clicking always takes you back to Home */}
        <Link to="/" className="text-lg font-bold tracking-tight text-white">
          React Learnings
        </Link>
        <Link to="/" className="text-lg font-bold tracking-tight text-white">
          Home
        </Link>

      </div>
    </header>
  );
}