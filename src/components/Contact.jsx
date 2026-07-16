function Contact() {
  return (
    <section id="connect" className="py-24">

      <div className="max-w-4xl mx-auto text-center px-6">

        <h2 className="text-5xl font-bold">
          Let's <span className="text-cyan-400">Connect</span>
        </h2>

        <p className="text-gray-400 mt-5">
          Feel free to connect with me for opportunities,
          collaborations, or just to say hello.
        </p>

        <div className="flex justify-center gap-6 mt-10">

          <a
            href="#"
            className="px-6 py-3 rounded-lg border border-cyan-400 hover:bg-cyan-400 hover:text-black transition"
          >
            GitHub
          </a>

          <a
            href="#"
            className="px-6 py-3 rounded-lg border border-cyan-400 hover:bg-cyan-400 hover:text-black transition"
          >
            LinkedIn
          </a>

          <a
            href="mailto:your@email.com"
            className="px-6 py-3 rounded-lg border border-cyan-400 hover:bg-cyan-400 hover:text-black transition"
          >
            Email
          </a>

        </div>

      </div>

    </section>
  );
}

export default Contact;