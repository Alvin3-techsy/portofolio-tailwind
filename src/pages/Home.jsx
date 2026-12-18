import { useState } from 'react'

function Home() {

  // Data formulir Contact
  const initialFormData = {
    name: '',
    email: '',
    subject: '',
    message: '',
  }

  const [formData, setFormData] = useState(initialFormData)
  const [isSubmitted, setIsSubmitted] = useState(false)


  // Data Technical Skills
  const skills = [
    {
      name: 'HTML',
      description: 'Building the structure of web pages.',
      logo: 'https://cdn.simpleicons.org/html5/E34F26',
    },
    {
      name: 'CSS',
      description: 'Designing and styling web interfaces.',
      logo: 'https://cdn.simpleicons.org/css',
    },
    {
      name: 'JavaScript',
      description: 'Creating interactive website features.',
      logo: 'https://cdn.simpleicons.org/javascript/F7DF1E',
    },
    {
      name: 'React JS',
      description: 'Building user interfaces with components.',
      logo: 'https://cdn.simpleicons.org/react/61DAFB',
    },
    {
      name: 'PHP',
      description: 'Developing server-side applications.',
      logo: 'https://cdn.simpleicons.org/php/777BB4',
    },
    {
      name: 'MySQL',
      description: 'Managing and storing database information.',
      logo: 'https://cdn.simpleicons.org/mysql/4479A1',
    },
    {
      name: 'Python',
      description: 'Web building and data analysis.',
      logo: 'https://cdn.simpleicons.org/python/3776AB',
    },
    // {
    //   name: 'Dart',
    //   description: 'Programming language for Flutter applications.',
    //   logo: 'https://cdn.simpleicons.org/dart/0175C2',
    // },
  ]

  // Data Development Tools
  const tools = [
    {
      name: 'Visual Studio Code',
      description: 'Code editor',
      logo: 'https://cdn.simpleicons.org/v',
    },
    {
      name: 'Git',
      description: 'Version control',
      logo: 'https://cdn.simpleicons.org/git',
    },
    {
      name: 'GitHub',
      description: 'Code repository',
      logo: 'https://cdn.simpleicons.org/github',
    },
    {
      name: 'Vite',
      description: 'Frontend build tool',
      logo: 'https://cdn.simpleicons.org/vite',
    },
    {
      name: 'Tailwind CSS',
      description: 'CSS framework',
      logo: 'https://cdn.simpleicons.org/tailwindcss',
    },
    {
      name: 'Bootstrap',
      description: 'CSS framework',
      logo: 'https://cdn.simpleicons.org/bootstrap',
    },
  ]

  
  // Data seluruh proyek
  const projects = [
    {
      id: 1,
      title: 'To-Do List App',
      category: 'React',
      description:
        'A simple task management application that allows users to add, complete, and delete their daily tasks.',
      technologies: ['React', 'JavaScript', 'Bootstrap'],
      image: '/images/projects/1.png',
      github: '',
      demo: '',
    },
    {
      id: 2,
      title: 'Personal Portfolio',
      category: 'React',
      description:
        'My first design of a personal portfolio website to introduce myself, showcase my projects, and provide contact information.',
      technologies: ['React', 'Tailwind CSS', 'React Router'],
      image: '/images/projects/2.png',
      github: '',
      demo: '',
    },
    {
      id: 3,
      title: 'Marvelpedia',
      category: 'PHP',
      description:
        'A web-based interactive information system about Marvel characters.',
      technologies: ['PHP', 'MySQL', 'Bootstrap'],
      image: '/images/projects/3.png',
      github: '',
      demo: '',
    },
    {
      id: 4,
      title: 'OBENG',
      category: 'PHP',
      description:
        'A mobile and web based application that provides online workshop booking.',
      technologies: ['PHP', 'MySQL'],
      image: '/images/projects/4.png',
      github: '',
      demo: '',
    },
  ]

  // Daftar kategori
  const categories = ['All', 'React', 'PHP',]

  // Menyimpan kategori yang dipilih
  const [activeCategory, setActiveCategory] = useState('All')

  // Menyaring proyek berdasarkan kategori
  const filteredProjects =
    activeCategory === 'All'
      ? projects
      : projects.filter(
          (project) => project.category === activeCategory
        )


  // Handle input changes
  const handleChange = (event) => {

    const { name, value } = event.target

    setFormData((previousData) => ({
      ...previousData,
      [name]: value,
    }))

    setIsSubmitted(false)

  }

  // Handle form submission
  const handleSubmit = (event) => {

    event.preventDefault()

    setFormData(initialFormData)

    setIsSubmitted(true)

  }

  return (
    <div>

      {/* ================================== */}
      {/* SECTION 1: HOME */}
      {/* ================================== */}

      <section
        id="home"
        className="scroll-mt-24 min-h-[85vh] flex items-center px-6 py-20 md:px-10 lg:px-16"
      >

        <div className="max-w-6xl mx-auto w-full grid grid-cols-1 md:grid-cols-2 gap-12 items-center">

          {/* Introduction */}
          <div>

            <p className="text-cyan-400 font-semibold tracking-widest text-sm mb-5">
              WELCOME TO MY PORTFOLIO
            </p>

            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-tight">
              Building Digital Experiences Through
              <span className="text-cyan-400"> Code.</span>
            </h1>

            <p className="text-slate-400 text-base md:text-lg mt-6 leading-relaxed">
              Hello! I am an Information Technology student
              with an interest in web development, programming,
              and exploring new technologies.
            </p>

            <div className="flex flex-wrap gap-4 mt-8">

              <a
                href="#projects"
                className="bg-cyan-500 text-slate-950 px-6 py-3 rounded-lg font-semibold hover:bg-cyan-400 transition duration-300"
              >
                Explore My Projects
              </a>

              <a
                href="#contact"
                className="border border-slate-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-slate-800 transition duration-300"
              >
                Contact Me
              </a>

            </div>

            <div className="flex flex-wrap gap-3 mt-8">

              {['React', 'JavaScript', 'PHP', 'Tailwind CSS','Python'].map((item) => (

                <span
                  key={item}
                  className="bg-slate-800 text-cyan-300 px-4 py-2 rounded-full text-sm"
                >
                  {item}
                </span>

              ))}

            </div>

          </div>

          {/* Profile Image */}
          <div className="flex justify-center md:justify-end">

            <div className="w-64 h-64 md:w-80 md:h-80 rounded-3xl border-2 border-cyan-400 p-2 bg-slate-800">

              <img
                src="/images/profile2.jpg"
                alt="Profile Photo"
                className="w-full h-full rounded-2xl object-cover"
              />

            </div>

          </div>

        </div>

      </section>


      {/* ================================== */}
      {/* SECTION 2: ABOUT */}
      {/* ================================== */}

      <section
        id="about"
        className="scroll-mt-24 px-6 py-20 md:px-10 lg:px-16 bg-[#0d1424]"
      >

        <div className="max-w-6xl mx-auto">

          <p className="text-cyan-400 font-semibold tracking-widest text-sm">
            GET TO KNOW ME
          </p>

          <h2 className="text-3xl md:text-4xl font-bold text-white mt-3">
            About Me
          </h2>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mt-10">

            {/* Description */}
            <div className="lg:col-span-2 bg-[#111c30] border border-slate-800 p-8 rounded-2xl">

              <h3 className="text-2xl font-bold text-white mb-5">
                Who I Am
              </h3>

              <p className="text-slate-400 leading-relaxed mb-4">
                I am an Information Technology student
                interested in web development and software
                development.
              </p>

              <p className="text-slate-400 leading-relaxed mb-4">
                I enjoy exploring new technologies, learning
                programming languages, and building projects
                that help me improve my technical skills.
              </p>

              <p className="text-slate-400 leading-relaxed">
                My goal is to continuously learn, gain new
                experiences, and develop my abilities in
                the technology field.
              </p>

            </div>

            {/* Personal Information */}
            <div className="bg-[#111c30] border border-slate-800 p-8 rounded-2xl">

              <h3 className="text-xl font-bold text-white mb-6">
                At a Glance
              </h3>

              <div className="space-y-6">

                <div>
                  <p className="text-slate-500 text-sm">
                    Field of Study
                  </p>
                  <p className="text-white mt-1">
                    Information Technology
                  </p>
                </div>

                <div>
                  <p className="text-slate-500 text-sm">
                    Main Interest
                  </p>
                  <p className="text-white mt-1">
                    Web Development
                  </p>
                </div>

                <div>
                  <p className="text-slate-500 text-sm">
                    Current Focus
                  </p>
                  <p className="text-white mt-1">
                    Frontend Development
                  </p>
                </div>

              </div>

            </div>

          </div>

        </div>

      </section>


      
      {/* ================================== */}
      {/* SECTION 3: TECHNICAL SKILLS */}
      {/* ================================== */}

      <section
        id="skills"
        className="scroll-mt-24 px-6 py-20 md:px-10 lg:px-16"
      >

        <div className="max-w-6xl mx-auto">

          <p className="text-cyan-400 font-semibold tracking-widest text-sm">
            WHAT I CAN DO
          </p>

          <h2 className="text-3xl md:text-4xl font-bold text-white mt-3">
            My Technical Skills
          </h2>

          <p className="text-slate-400 mt-4 max-w-2xl">
            Technologies and programming languages that I
            have explored throughout my learning journey.
          </p>

          {/* Skills Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mt-10">

            {skills.map((skill) => (

              <div
                key={skill.name}
                className="bg-[#111c30] border border-slate-800 p-6 rounded-xl hover:border-cyan-500 hover:-translate-y-1 transition duration-300"
              >

                {/* Skill Logo */}
                <div className="w-12 h-12 bg-slate-800 rounded-lg flex items-center justify-center p-2 mb-5">

                  <img
                    src={skill.logo}
                    alt={`${skill.name} logo`}
                    className="w-full h-full object-contain"
                    loading="lazy"
                  />

                </div>

                {/* Skill Name */}
                <h3 className="text-lg font-bold text-white">
                  {skill.name}
                </h3>

                {/* Skill Description */}
                <p className="text-slate-400 text-sm mt-3 leading-relaxed">
                  {skill.description}
                </p>

              </div>

            ))}

          </div>

        </div>

      </section>


      
      {/* ================================== */}
      {/* SECTION 4: TOOLS */}
      {/* ================================== */}

      <section
        id="tools"
        className="scroll-mt-24 px-6 py-20 md:px-10 lg:px-16 bg-[#0d1424]"
      >

        <div className="max-w-6xl mx-auto">

          {/* Heading */}
          <p className="text-cyan-400 font-semibold tracking-widest text-sm">
            MY DEVELOPMENT ENVIRONMENT
          </p>

          <h2 className="text-3xl md:text-4xl font-bold text-white mt-3">
            Tools I Use
          </h2>

          <p className="text-slate-400 mt-4 max-w-2xl">
            Software and development tools that support
            my programming and project development.
          </p>


          {/* Tools Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 mt-10">

            {tools.map((tool) => (

              <div
                key={tool.name}
                className="bg-[#111c30] border border-slate-800 p-6 rounded-xl flex items-center gap-5 hover:border-cyan-500 hover:-translate-y-1 transition duration-300"
              >

                {/* Tool Logo */}
                <div className="w-14 h-14 shrink-0 bg-slate-800 rounded-xl flex items-center justify-center p-3">

                  <img
                    src={tool.logo}
                    alt={`${tool.name} logo`}
                    loading="lazy"
                    className="w-full h-full object-contain"
                  />

                </div>


                {/* Tool Information */}
                <div>

                  <h3 className="text-white text-base font-bold">
                    {tool.name}
                  </h3>

                  <p className="text-slate-400 text-sm mt-1">
                    {tool.description}
                  </p>

                </div>

              </div>

            ))}

          </div>

        </div>

      </section>



      
      {/* ================================== */}
      {/* SECTION 5: PROJECTS */}
      {/* ================================== */}

      <section
        id="projects"
        className="scroll-mt-24 px-6 py-20 md:px-10 lg:px-16"
      >

        <div className="max-w-6xl mx-auto">

          {/* Page Heading */}
          <p className="text-cyan-400 font-semibold tracking-widest text-sm">
            MY RECENT WORK
          </p>

          <h2 className="text-3xl md:text-4xl font-bold text-white mt-3">
            Projects I've Worked On
          </h2>

          <p className="text-slate-400 mt-4 max-w-2xl">
            A selection of projects I have developed while
            learning and exploring programming.
          </p>


          {/* Category Filter */}
          <div className="flex flex-wrap gap-3 mt-10 mb-8">

            {categories.map((category) => (

              <button
                key={category}
                onClick={() => setActiveCategory(category)}
                className={`px-5 py-2 rounded-lg font-medium text-sm transition duration-300 ${
                  activeCategory === category
                    ? 'bg-cyan-500 text-slate-950 shadow-md'
                    : 'bg-[#111c30] text-slate-300 border border-slate-700 hover:border-cyan-500 hover:text-cyan-400'
                }`}
              >
                {category}
              </button>

            ))}

          </div>


          {/* Projects Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">

            {filteredProjects.map((project) => (

              <article
                key={project.id}
                className="bg-[#111c30] rounded-2xl overflow-hidden border border-slate-800 hover:border-cyan-500 hover:shadow-lg transition duration-300"
              >

                {/* Project Image */}
                <div className="h-52 overflow-hidden bg-slate-800">

                  <img
                    src={project.image}
                    alt={`${project.title} preview`}
                    loading="lazy"
                    className="w-full h-full object-cover hover:scale-105 transition duration-500"
                  />

                </div>


                {/* Project Information */}
                <div className="p-6">

                  {/* Category */}
                  <span className="inline-block bg-cyan-400/10 text-cyan-400 px-3 py-1 rounded-full text-xs font-semibold">
                    {project.category}
                  </span>


                  {/* Project Title */}
                  <h3 className="text-xl font-bold text-white mt-4">
                    {project.title}
                  </h3>


                  {/* Description */}
                  <p className="text-slate-400 text-sm leading-relaxed mt-3">
                    {project.description}
                  </p>


                  {/* Technologies */}
                  <div className="flex flex-wrap gap-2 mt-5">

                    {project.technologies.map((technology) => (

                      <span
                        key={technology}
                        className="bg-slate-800 text-slate-300 px-3 py-2 rounded-md text-xs"
                      >
                        {technology}
                      </span>

                    ))}

                  </div>


                  {/* Project Links */}
                  {(project.github || project.demo) && (

                    <div className="flex flex-wrap gap-4 mt-6 pt-4 border-t border-slate-700">

                      {project.github && (
                        <a
                          href={project.github}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-cyan-400 text-sm font-semibold hover:text-cyan-300 transition"
                        >
                          GitHub →
                        </a>
                      )}

                      {project.demo && (
                        <a
                          href={project.demo}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-cyan-400 text-sm font-semibold hover:text-cyan-300 transition"
                        >
                          Live Demo →
                        </a>
                      )}

                    </div>

                  )}

                </div>

              </article>

            ))}

          </div>

        </div>

      </section>


      {/* ================================== */}
      {/* SECTION 6: MY FOCUS */}
      {/* ================================== */}

      <section
        id="focus"
        className="scroll-mt-24 px-6 py-20 md:px-10 lg:px-16 bg-[#0d1424]"
      >

        <div className="max-w-6xl mx-auto">

          <p className="text-cyan-400 font-semibold tracking-widest text-sm">
            WHAT I'M EXPLORING
          </p>

          <h2 className="text-3xl md:text-4xl font-bold text-white mt-3">
            My Current Focus
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-10">

            <div className="bg-[#111c30] border border-slate-800 p-7 rounded-xl">

              <h3 className="text-xl text-white font-bold">
                Frontend Development
              </h3>

              <p className="text-slate-400 text-sm mt-4 leading-relaxed">
                Exploring React, Tailwind CSS, and
                responsive website development.
              </p>

            </div>

            <div className="bg-[#111c30] border border-slate-800 p-7 rounded-xl">

              <h3 className="text-xl text-white font-bold">
                Backend Development
              </h3>

              <p className="text-slate-400 text-sm mt-4 leading-relaxed">
                Learning server-side development,
                PHP, and database management using MySQL.
              </p>

            </div>

            <div className="bg-[#111c30] border border-slate-800 p-7 rounded-xl">

              <h3 className="text-xl text-white font-bold">
                Mobile Development
              </h3>

              <p className="text-slate-400 text-sm mt-4 leading-relaxed">
                Exploring mobile application development
              </p>

            </div>

          </div>

        </div>

      </section>


      {/* ================================== */}
      {/* SECTION 7: CONTACT */}
      {/* ================================== */}

      <section
        id="contact"
        className="scroll-mt-24 px-6 py-20 md:px-10 lg:px-16"
      >

        <div className="max-w-6xl mx-auto">

          <p className="text-cyan-400 font-semibold tracking-widest text-sm">
            GET IN TOUCH
          </p>

          <h2 className="text-3xl md:text-4xl font-bold text-white mt-3">
            Contact Me
          </h2>

          <p className="text-slate-400 mt-4 max-w-2xl">
            Have a question or want to work together?
            Feel free to get in touch with me.
          </p>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mt-10 items-start">

            {/* Contact Information */}
            <div className="bg-[#0d1728] border border-slate-800 text-white p-8 rounded-2xl h-fit self-start">

              <h3 className="text-2xl font-bold">
                Let's Talk!
              </h3>

              <p className="text-slate-400 mt-4 leading-relaxed">
                I am always open to discussing new projects,
                creative ideas, or any available opportunities.
              </p>

              <div className="mt-10">

                <p className="text-slate-500 text-sm mb-2">
                  Email
                </p>

                <a
                  href="mailto:yourname@email.com"
                  className="text-white hover:text-cyan-400 transition"
                >
                  test@email.com
                </a>

              </div>

              <div className="mt-6">

                <p className="text-slate-500 text-sm mb-2">
                  GitHub
                </p>

                <a
                  href="https://github.com/username"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-white hover:text-cyan-400 transition"
                >
                  github.com/Alvin3-techsy
                </a>

              </div>

              <div className="mt-6">

                <p className="text-slate-500 text-sm mb-2">
                  Field of Interest
                </p>

                <p className="text-white">
                  Web Development
                </p>

              </div>

            </div>


            {/* Contact Form */}
            <div className="bg-[#111c30] border border-slate-800 p-8 rounded-2xl">

              <h3 className="text-2xl font-bold text-white mb-6">
                Send a Message
              </h3>

              <form
                onSubmit={handleSubmit}
                className="space-y-5"
              >

                <div>

                  <label
                    htmlFor="name"
                    className="block text-sm font-medium text-slate-300 mb-2"
                  >
                    Your Name
                  </label>

                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Enter your name"
                    required
                    className="w-full bg-[#0d1728] text-white px-4 py-3 border border-slate-700 rounded-lg outline-none focus:ring-2 focus:ring-cyan-500 focus:border-cyan-500"
                  />

                </div>


                <div>

                  <label
                    htmlFor="email"
                    className="block text-sm font-medium text-slate-300 mb-2"
                  >
                    Your Email
                  </label>

                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="Enter your email"
                    required
                    className="w-full bg-[#0d1728] text-white px-4 py-3 border border-slate-700 rounded-lg outline-none focus:ring-2 focus:ring-cyan-500 focus:border-cyan-500"
                  />

                </div>


                <div>

                  <label
                    htmlFor="subject"
                    className="block text-sm font-medium text-slate-300 mb-2"
                  >
                    Subject
                  </label>

                  <input
                    type="text"
                    id="subject"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    placeholder="Enter message subject"
                    required
                    className="w-full bg-[#0d1728] text-white px-4 py-3 border border-slate-700 rounded-lg outline-none focus:ring-2 focus:ring-cyan-500 focus:border-cyan-500"
                  />

                </div>


                <div>

                  <label
                    htmlFor="message"
                    className="block text-sm font-medium text-slate-300 mb-2"
                  >
                    Your Message
                  </label>

                  <textarea
                    id="message"
                    name="message"
                    rows="5"
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Write your message here..."
                    required
                    minLength={10}
                    className="w-full bg-[#0d1728] text-white px-4 py-3 border border-slate-700 rounded-lg outline-none focus:ring-2 focus:ring-cyan-500 focus:border-cyan-500 resize-none"
                  />

                </div>


                <button
                  type="submit"
                  className="w-full bg-cyan-500 text-slate-950 py-3 rounded-lg font-bold hover:bg-cyan-400 transition duration-300"
                >
                  Send Message
                </button>


                {isSubmitted && (

                  <div
                    role="status"
                    className="bg-cyan-500/10 border border-cyan-500/30 text-cyan-300 p-4 rounded-lg text-sm"
                  >
                    Your form has been validated successfully.
                    However, this only a test and does not send a real email.
                  </div>

                )}

              </form>

            </div>

          </div>

        </div>

      </section>

    </div>
  )
}

export default Home
