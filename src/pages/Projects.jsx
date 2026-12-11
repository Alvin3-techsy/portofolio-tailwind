function Projects() {

  // Data project yang sudah selesai
  const project = {
    title: 'To-Do List App',
    category: 'React',
    description:
      'A simple task management application that allows users to add, complete, and delete their daily tasks.',
    technologies: ['React', 'JavaScript', 'Bootstrap'],
    image: '/images/projects/1.png',
    github: '',
    demo: '',
  }

  return (
    <section className="bg-slate-50 min-h-screen">

      <div className="max-w-6xl mx-auto px-6 py-16 md:py-20">

        {/* Page Heading */}
        <div className="max-w-3xl mb-12">

          <h1 className="text-4xl md:text-5xl font-bold text-slate-900">
            My Projects
          </h1>

          <p className="text-slate-600 mt-4 leading-relaxed">
            A collection of projects and applications
            I have developed while learning web and
            software development.
          </p>

        </div>

        {/* Two Column Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">

          {/* Completed Project */}
          <article className="bg-white rounded-2xl overflow-hidden border border-slate-200 shadow-sm hover:shadow-lg transition duration-300">

            {/* Project Image */}
            <div className="h-64 overflow-hidden bg-slate-200">

              <img
                src={project.image}
                alt={`${project.title} preview`}
                loading="lazy"
                className="w-full h-full object-cover hover:scale-105 transition duration-500"
              />

            </div>

            {/* Project Information */}
            <div className="p-6 md:p-8">

              <span className="inline-block bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-xs font-semibold">
                {project.category}
              </span>

              <h2 className="text-2xl font-bold text-slate-900 mt-4">
                {project.title}
              </h2>

              <p className="text-slate-600 text-sm leading-relaxed mt-3">
                {project.description}
              </p>

              {/* Technologies */}
              <div className="flex flex-wrap gap-2 mt-5">

                {project.technologies.map((technology) => (

                  <span
                    key={technology}
                    className="bg-slate-100 text-slate-600 px-3 py-2 rounded-md text-xs font-medium"
                  >
                    {technology}
                  </span>

                ))}

              </div>

              {/* Project Links */}
              {(project.github || project.demo) && (

                <div className="flex flex-wrap gap-4 mt-6 pt-5 border-t border-slate-100">

                  {project.github && (
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-blue-600 text-sm font-semibold hover:text-blue-800"
                    >
                      GitHub →
                    </a>
                  )}

                  {project.demo && (
                    <a
                      href={project.demo}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-blue-600 text-sm font-semibold hover:text-blue-800"
                    >
                      Live Demo →
                    </a>
                  )}

                </div>

              )}

            </div>

          </article>

            </div>

          </div>

    </section>
  )
}

export default Projects
