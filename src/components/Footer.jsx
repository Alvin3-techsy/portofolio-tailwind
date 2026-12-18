function Footer() {
  return (
    <footer className="bg-[#0d1424] border-t border-slate-800 px-6 py-8">

      <div className="max-w-6xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-4">

        <div>
          <h2 className="text-white font-bold text-lg">
            MyPortfolio<span className="text-cyan-400">.</span>
          </h2>

          <p className="text-slate-500 text-sm mt-2">
            Learning, Building, and Growing.
          </p>
        </div>

        <a
          href="#home"
          className="text-slate-400 hover:text-cyan-400 text-sm transition"
        >
          Back to Top
        </a>

        <p className="text-slate-500 text-xs">
          © {new Date().getFullYear()} MyPortfolio.
          All Rights Reserved.
        </p>

      </div>

    </footer>
  )
}

export default Footer
