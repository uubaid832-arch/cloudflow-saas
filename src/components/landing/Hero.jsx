import { motion } from "framer-motion";
import { FaPlay, FaArrowDown } from "react-icons/fa";

function Hero() {
  return (
    <section className="relative bg-[#020617] overflow-hidden pt-32 pb-20">
      {/* Background Glow */}

      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[700px] h-[700px] bg-cyan-500/10 blur-[140px]" />

      <div className="absolute bottom-0 right-0 w-80 h-80 bg-purple-600/10 blur-[120px]" />

      <div className="max-w-7xl mx-auto px-6">
        {/* Hero Text */}

        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center"
        >
          <div className="inline-flex items-center gap-2 bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 px-5 py-2 rounded-full">
            🚀 AI Powered SaaS Platform
          </div>

          <h1 className="text-5xl md:text-7xl font-black mt-8 leading-tight text-white">
            One Platform.
            <br />
            <span className="text-cyan-400">Unlimited Productivity.</span>
          </h1>

          <p className="max-w-3xl mx-auto mt-8 text-xl text-slate-400 leading-9">
            CloudFlow helps businesses manage projects, automate workflows,
            collaborate with teams, monitor analytics and scale faster from one
            powerful cloud platform.
          </p>

          <div className="flex justify-center gap-5 flex-wrap mt-10">
            <button className="bg-cyan-500 hover:bg-cyan-600 px-8 py-4 rounded-xl font-semibold transition">
              Get Started
            </button>

            <button className="border border-slate-700 hover:border-cyan-500 hover:bg-slate-900 px-8 py-4 rounded-xl flex items-center gap-3 transition">
              <FaPlay />
              Watch Demo
            </button>
          </div>

          <div className="mt-8 text-slate-400">
            ⭐⭐⭐⭐⭐
            <span className="ml-3">
              Rated <span className="text-white font-semibold">4.9/5</span>
              by 50,000+ businesses
            </span>
          </div>
        </motion.div>

        {/* Trusted Companies */}

        <div className="mt-20">
          <p className="text-center uppercase tracking-[5px] text-slate-500 text-sm">
            Trusted by Industry Leaders
          </p>

          <div className="grid grid-cols-2 md:grid-cols-5 gap-10 mt-10">
            {["Google", "Microsoft", "Spotify", "Slack", "Netflix"].map(
              (company) => (
                <div
                  key={company}
                  className="text-center text-slate-500 text-xl font-semibold hover:text-white transition"
                >
                  {company}
                </div>
              ),
            )}
          </div>
        </div>

        {/* Statistics */}

        <div className="grid md:grid-cols-4 gap-8 mt-24">
          {[
            ["50K+", "Happy Users"],
            ["99.9%", "System Uptime"],
            ["150+", "Countries"],
            ["4.9★", "Customer Rating"],
          ].map((item, index) => (
            <div
              key={index}
              className="bg-slate-900 border border-slate-800 rounded-2xl p-8 text-center hover:border-cyan-500 transition"
            >
              <h2 className="text-4xl font-bold text-cyan-400">{item[0]}</h2>

              <p className="text-slate-400 mt-3">{item[1]}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="flex justify-center mt-16 animate-bounce">
        <FaArrowDown className="text-cyan-400 text-2xl" />
      </div>
    </section>
  );
}

export default Hero;
