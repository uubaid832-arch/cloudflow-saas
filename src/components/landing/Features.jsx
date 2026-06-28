import { features } from "../../data/features";
import { motion } from "framer-motion";

function Features() {
  return (
    <section id="features" className="py-24 px-6 bg-slate-950">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-4xl font-bold text-center mb-4">
          Powerful Features
        </h2>

        <p className="text-center text-gray-400 mb-16">
          Everything you need to grow your business.
        </p>

        <div className="grid md:grid-cols-3 gap-8">
          {features.map((feature, index) => {
            const Icon = feature.icon;

            return (
              <motion.div
                key={index}
                whileHover={{ scale: 1.05 }}
                className="bg-slate-900 p-8 rounded-2xl border border-slate-800"
              >
                <Icon size={40} className="text-cyan-400 mb-4" />

                <h3 className="text-xl font-semibold mb-3">{feature.title}</h3>

                <p className="text-gray-400">{feature.description}</p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default Features;
