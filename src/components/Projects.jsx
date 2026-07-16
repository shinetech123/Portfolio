function Projects() {
  return (
    <section id="work" className="py-24">
      <div className="max-w-7xl mx-auto px-6">

        <h2 className="text-5xl font-bold text-center">
          My <span className="text-cyan-400">Projects</span>
        </h2>

        <p className="text-center text-gray-400 mt-4 mb-14">
          Some projects I've built while learning development and DevOps.
        </p>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">

          {/* Project 1 */}
          <div className="bg-slate-900 rounded-xl border border-cyan-500/20 p-6 hover:border-cyan-400 hover:-translate-y-2 hover:shadow-[0_0_25px_rgba(34,211,238,0.3)] transition duration-300">

            <h3 className="text-2xl font-bold">
              Student Management System
            </h3>

            <p className="text-gray-400 mt-3">
              React • Node.js • PostgreSQL
            </p>

            <button className="mt-6 px-5 py-2 rounded-lg bg-cyan-400 text-black font-semibold hover:bg-cyan-300">
              Coming Soon
            </button>

          </div>

          {/* Project 2 */}
          <div className="bg-slate-900 rounded-xl border border-cyan-500/20 p-6 hover:border-cyan-400 hover:-translate-y-2 hover:shadow-[0_0_25px_rgba(34,211,238,0.3)] transition duration-300">

            <h3 className="text-2xl font-bold">
              AWS Deployment
            </h3>

            <p className="text-gray-400 mt-3">
              AWS EC2 • Linux • Nginx
            </p>

            <button className="mt-6 px-5 py-2 rounded-lg bg-cyan-400 text-black font-semibold hover:bg-cyan-300">
              Coming Soon
            </button>

          </div>

          {/* Project 3 */}
          <div className="bg-slate-900 rounded-xl border border-cyan-500/20 p-6 hover:border-cyan-400 hover:-translate-y-2 hover:shadow-[0_0_25px_rgba(34,211,238,0.3)] transition duration-300">

            <h3 className="text-2xl font-bold">
              CI/CD Pipeline
            </h3>

            <p className="text-gray-400 mt-3">
              GitHub Actions • Docker
            </p>

            <button className="mt-6 px-5 py-2 rounded-lg bg-cyan-400 text-black font-semibold hover:bg-cyan-300">
              Coming Soon
            </button>

          </div>

        </div>

      </div>
    </section>
  );
}

export default Projects;