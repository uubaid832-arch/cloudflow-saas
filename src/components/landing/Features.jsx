import {
  FaChartLine,
  FaUsers,
  FaRobot,
  FaCloud,
  FaShieldAlt,
  FaHeadset,
} from "react-icons/fa";
import { motion } from "framer-motion";

const features = [
  {
    icon: <FaChartLine />,
    title: "Advanced Analytics",
    description:
      "Gain real-time insights with interactive dashboards and detailed reports.",
  },
  {
    icon: <FaUsers />,
    title: "Team Collaboration",
    description:
      "Manage projects, assign tasks, and collaborate with your team in one place.",
  },
  {
    icon: <FaRobot />,
    title: "AI Automation",
    description:
      "Automate repetitive workflows to improve productivity and reduce manual effort.",
  },
  {
    icon: <FaCloud />,
    title: "Cloud Storage",
    description:
      "Access your data securely from anywhere with unlimited cloud storage.",
  },
  {
    icon: <FaShieldAlt />,
    title: "Enterprise Security",
    description:
      "Protect your business with end-to-end encryption and role-based access control.",
  },
  {
    icon: <FaHeadset />,
    title: "24/7 Support",
    description:
      "Our support team is available anytime to help your business succeed.",
  },
];

function Features() {
  return (
    <section id="features" className="bg-slate-900 py-24 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-white">
            Everything You Need to Grow
          </h2>

          <p className="text-slate-400 mt-4 max-w-2xl mx-auto">
            Powerful tools designed to simplify your workflow and improve
            business productivity.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -8 }}
              className="bg-slate-950 border border-slate-800 rounded-3xl p-8 hover:border-cyan-500 transition-all duration-300"
            >
              <div className="w-16 h-16 rounded-2xl bg-cyan-500/10 text-cyan-400 flex items-center justify-center text-3xl mb-6">
                {feature.icon}
              </div>

              <h3 className="text-2xl font-semibold text-white mb-4">
                {feature.title}
              </h3>

              <p className="text-slate-400 leading-7">{feature.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Features;
