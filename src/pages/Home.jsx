import { Link } from 'react-router-dom'

function Home() {
  return (
    <section className="bg-slate-50">
      <div className="max-w-6xl mx-auto px-6 py-20">

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">

          {/* Introduction */}
          <div className="text-center md:text-left">

            <p className="text-blue-600 font-semibold tracking-widest text-sm mb-4">
              WELCOME TO MY PORTFOLIO
            </p>

            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-slate-900 leading-tight">
              Hello, I'm Alvin. an aspiring  
              <span className="text-blue-600"> Web Developer.</span>
            </h1>

            <p className="text-slate-600 text-base md:text-lg mt-6 leading-relaxed">
              I am an Information Technology student who enjoys
              learning programming, exploring new technologies,
              and building websites.
            </p>

            {/* Navigation Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 mt-8 justify-center md:justify-start">

              <Link
                to="/projects"
                className="bg-blue-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-700 transition duration-300"
              >
                View My Projects
              </Link>

              <Link
                to="/contact"
                className="border border-slate-300 text-slate-700 px-6 py-3 rounded-lg font-semibold hover:bg-slate-100 transition duration-300"
              >
                Contact Me
              </Link>

            </div>

            {/* Skills */}
            <div className="mt-10">

              <p className="text-slate-500 text-sm mb-3">
                Technologies I Explore:
              </p>

              <div className="flex flex-wrap gap-3 justify-center md:justify-start">

                <span className="bg-slate-200 text-slate-700 px-4 py-2 rounded-full text-sm">
                  HTML
                </span>

                <span className="bg-slate-200 text-slate-700 px-4 py-2 rounded-full text-sm">
                  CSS
                </span>

                <span className="bg-slate-200 text-slate-700 px-4 py-2 rounded-full text-sm">
                  JavaScript
                </span>

                <span className="bg-slate-200 text-slate-700 px-4 py-2 rounded-full text-sm">
                  React
                </span>

              </div>

            </div>

          </div>

          {/* Profile Image */}
          <div className="flex justify-center md:justify-end">

            <div className="w-64 h-64 md:w-80 md:h-80">

              <img
                src="/images/profile.jpg"
                alt="Profile Photo"
                className="w-full h-full object-cover rounded-3xl shadow-xl"
              />

            </div>

          </div>

        </div>

      </div>
    </section>
  )
}

export default Home
