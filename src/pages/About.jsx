function About() {

  // Data teknologi yang pernah dipelajari
  const skills = [
    {
      name: 'HTML',
      description: 'Building the structure of web pages.',
    },
    {
      name: 'CSS',
      description: 'Designing and styling web interfaces.',
    },
    {
      name: 'JavaScript',
      description: 'Creating interactive website features.',
    },
    {
      name: 'React JS',
      description: 'Building user interfaces with components.',
    },
    {
      name: 'PHP',
      description: 'Developing server-side web applications.',
    },
    {
      name: 'Python',
      description: 'Web building and data analysis.',
    },
  ]

  // Data tools yang digunakan
  const tools = [
    'Visual Studio Code',
    'Git',
    'GitHub',
    'Vite',
    'Tailwind CSS',
    'Bootstrap',
  ]

  return (
    <section className="bg-slate-50 min-h-screen">

      <div className="max-w-6xl mx-auto px-6 py-16 md:py-20">

        {/* Page Heading */}
        <div className="max-w-3xl mb-12">

          <h1 className="text-4xl md:text-5xl font-bold text-slate-900">
            About Me
          </h1>

          <p className="text-slate-600 mt-4 leading-relaxed">
            A little introduction about myself, my background,
            and my interests in the world of technology.
          </p>

        </div>

        {/* Introduction Section */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

          {/* About Description */}
          <div className="lg:col-span-2 bg-white p-8 rounded-2xl shadow-sm border border-slate-200">

            <h2 className="text-2xl font-bold text-slate-900 mb-5">
              Who I Am
            </h2>

            <p className="text-slate-600 leading-relaxed mb-4">
              Hello! I am an Information Technology student
              with an interest in web development and
              software development.
            </p>

            <p className="text-slate-600 leading-relaxed mb-4">
              I enjoy exploring new technologies, learning
              programming languages, and building projects
              that help me improve my technical skills.
            </p>

            <p className="text-slate-600 leading-relaxed">
              My goal is to continuously learn, gain new
              experiences, and develop my skills in the
              technology field.
            </p>

          </div>

          {/* Personal Information */}
          <div className="bg-slate-900 p-8 rounded-2xl shadow-sm">

            <h2 className="text-2xl font-bold text-white mb-6">
              At a Glance
            </h2>

            <div className="space-y-5">

              <div>
                <p className="text-slate-400 text-sm">
                  Field of Study
                </p>
                <p className="text-white font-medium mt-1">
                  Information Technology
                </p>
              </div>

              <div>
                <p className="text-slate-400 text-sm">
                  Main Interest
                </p>
                <p className="text-white font-medium mt-1">
                  Web Development
                </p>
              </div>

              <div>
                <p className="text-slate-400 text-sm">
                  Current Focus
                </p>
                <p className="text-white font-medium mt-1">
                  FullStack Web Development
                </p>
              </div>

            </div>

          </div>

        </div>

        {/* Education Section */}
        <div className="mt-16">

          <h2 className="text-2xl font-bold text-slate-900 mb-6">
            Education
          </h2>

          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">

            <div className="flex items-start gap-4">

              <div className="bg-blue-100 text-blue-600 w-12 h-12 rounded-xl flex items-center justify-center font-bold shrink-0">
                IT
              </div>

              <div>

                <h3 className="text-lg font-bold text-slate-900">
                  Universitas Bina Sarana Informatika
                </h3>

                <p className="text-slate-600 mt-1">
                  Information Technology
                </p>

                <p className="text-slate-400 text-sm mt-2">
                  2023 - Present
                </p>

              </div>

            </div>

          </div>

        </div>

        {/* Technical Skills Section */}
        <div className="mt-16">

          <div className="mb-6">

            <h2 className="text-2xl font-bold text-slate-900">
              Technical Skills
            </h2>

            <p className="text-slate-600 mt-2">
              Technologies and programming languages I have explored.
            </p>

          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">

            {skills.map((skill) => (

              <div
                key={skill.name}
                className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm hover:shadow-md transition duration-300"
              >

                <h3 className="text-lg font-bold text-slate-900">
                  {skill.name}
                </h3>

                <p className="text-slate-600 text-sm mt-2">
                  {skill.description}
                </p>

              </div>

            ))}

          </div>

        </div>

        {/* Development Tools Section */}
        <div className="mt-16">

          <h2 className="text-2xl font-bold text-slate-900 mb-6">
            Tools I Use
          </h2>

          <div className="flex flex-wrap gap-3">

            {tools.map((tool) => (

              <span
                key={tool}
                className="bg-blue-100 text-blue-700 px-5 py-3 rounded-lg font-medium text-sm"
              >
                {tool}
              </span>

            ))}

          </div>

        </div>

      </div>

    </section>
  )
}

export default About
