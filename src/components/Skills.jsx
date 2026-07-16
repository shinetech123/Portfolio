function Skills() {
  const skills = [
    "AWS",
    "Azure DevOps",
    "Docker",
    "Linux",
    "Git & GitHub",
    "React",
    "Node.js",
    "Python",
    "HTML",
    "CSS",
    "JavaScript",
    "Tailwind CSS",
  ];

  return (
    <section id="stack" className="py-24 px-6">
      <div className="max-w-7xl mx-auto">

        <h2 className="text-5xl font-bold text-center mb-4">
          Tech <span className="text-cyan-400">Stack</span>
        </h2>

        <p className="text-center text-gray-400 mb-12">
          Technologies I use while learning and building projects.
        </p>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">

          {skills.map((skill) => (
            <div
              key={skill}
              className="border border-cyan-400/20 rounded-xl p-6
              text-center font-semibold
              hover:border-cyan-400
              hover:shadow-[0_0_20px_#22d3ee]
              hover:-translate-y-2
              duration-300"
            >
              {skill}
            </div>
          ))}

        </div>

      </div>
    </section>
  );
}

export default Skills;