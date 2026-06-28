import { motion } from "framer-motion";
import { Link } from "react-router-dom";

function Hero() {
  return (
    <section className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-950 via-slate-900 to-cyan-950">
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        className="text-center"
      >
        <h1 className="text-6xl font-bold">
          Manage Business
          <span className="text-cyan-400"> Smarter</span>
        </h1>

        <p className="mt-6 text-xl text-gray-300 max-w-2xl mx-auto">
          Automate workflows, monitor analytics and grow faster using our SaaS
          platform.
        </p>

        <div className="mt-8 flex gap-4 justify-center">
          <Link to="/onboarding" className="bg-cyan-500 px-8 py-3 rounded-lg">
            Start Free Trial
          </Link>

          <button className="border px-8 py-3 rounded-lg">Watch Demo</button>
        </div>
      </motion.div>
    </section>
  );
}

export default Hero;
