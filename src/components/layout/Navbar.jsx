import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav className="fixed top-0 w-full bg-slate-900/90 backdrop-blur-md z-50">
      <div className="max-w-7xl mx-auto flex justify-between items-center p-5">
        <h1 className="text-2xl font-bold text-cyan-400">CloudFlow</h1>

        <ul className="hidden md:flex gap-8">
          <li>
            <a href="#features">Features</a>
          </li>
          <li>
            <a href="#pricing">Pricing</a>
          </li>
          <li>
            <a href="#faq">FAQ</a>
          </li>
          <li>
            <a href="#contact">Contact</a>
          </li>
        </ul>

        <Link
          to="/onboarding"
          className="bg-cyan-500 px-5 py-2 rounded-lg hover:bg-cyan-600"
        >
          Get Started
        </Link>
      </div>
    </nav>
  );
}

export default Navbar;
