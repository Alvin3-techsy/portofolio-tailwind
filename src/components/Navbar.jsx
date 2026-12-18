function Navbar() {

  // Data navigasi
  const navLinks = [
    { name: 'Home', id: 'home' },
    { name: 'About Me', id: 'about' },
    { name: 'My Skills', id: 'skills' },
    { name: 'Tools', id: 'tools' },
    { name: 'My Projects', id: 'projects' },
    { name: 'My Focus', id: 'focus' },
    { name: 'Contact', id: 'contact' },
  ]

  return (
    <>
      {/* ================================= */}
      {/* DESKTOP SIDEBAR */}
      {/* ================================= */}

      <aside className="hidden lg:flex fixed top-0 left-0 h-screen w-64 bg-[#0d1728] border-r border-slate-800 flex-col p-6 z-50 overflow-hidden">

        {/* Logo */}
        <a
          href="#home"
          className="text-2xl font-bold text-white shrink-0"
        >
          MyPortfolio<span className="text-cyan-400">.</span>
        </a>


        {/* Profile */}
        <div className="mt-8 text-center shrink-0">

          <img
            src="/images/profile.jpg"
            alt="Profile"
            className="w-20 h-20 rounded-full object-cover mx-auto border-2 border-cyan-400"
          />

          <h2 className="text-white font-bold mt-3">
            My Portfolio
          </h2>

          <p className="text-slate-400 text-xs mt-1">
            Information Technology Student
          </p>

        </div>


        {/* Navigation */}
        <nav
          aria-label="Main navigation"
          className="sidebar-nav mt-8 flex-1 min-h-0 overflow-y-auto flex flex-col gap-1.5 pr-1"
        >

          {navLinks.map((link) => (

            <a
              key={link.id}
              href={`#${link.id}`}
              className="text-slate-400 px-4 py-2.5 rounded-lg hover:bg-slate-800 hover:text-cyan-400 transition duration-300 text-sm font-medium shrink-0"
            >
              {link.name}
            </a>

          ))}

        </nav>


        {/* Sidebar Footer */}
        <div className="mt-4 pt-4 border-t border-slate-800 shrink-0">

          <p className="text-xs text-slate-500 text-center">
            © {new Date().getFullYear()} MyPortfolio
          </p>

        </div>

      </aside>


      {/* ================================= */}
      {/* MOBILE NAVIGATION */}
      {/* ================================= */}

      <header className="lg:hidden sticky top-0 z-50 bg-[#0d1728] border-b border-slate-800 px-5 py-4">

        {/* Logo */}
        <a
          href="#home"
          className="text-xl font-bold text-white"
        >
          MyPortfolio<span className="text-cyan-400">.</span>
        </a>


        {/* Navigation */}
        <nav
          aria-label="Mobile navigation"
          className="flex gap-5 overflow-x-auto whitespace-nowrap mt-4 pb-2"
        >

          {navLinks.map((link) => (

            <a
              key={link.id}
              href={`#${link.id}`}
              className="text-slate-400 hover:text-cyan-400 transition duration-300 text-sm shrink-0"
            >
              {link.name}
            </a>

          ))}

        </nav>

      </header>

    </>
  )
}

export default Navbar
