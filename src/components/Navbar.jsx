import { Link } from 'react-router-dom'

function Navbar() {
  return (
    <nav className="bg-slate-900 text-white px-6 py-4">
      <div className="max-w-6xl mx-auto flex items-center justify-between">

        {/* Logo */}
        <Link to="/" className="text-xl font-bold">
          MyPortfolio
        </Link>

        {/* Navigation */}
        <div className="flex gap-6">
          <Link to="/" className="hover:text-blue-400">
            Home
          </Link>

          <Link to="/about" className="hover:text-blue-400">
            About
          </Link>

          <Link to="/projects" className="hover:text-blue-400">
            Projects
          </Link>

          <Link to="/contact" className="hover:text-blue-400">
            Contact
          </Link>
        </div>

      </div>
    </nav>
  )
}

export default Navbar
