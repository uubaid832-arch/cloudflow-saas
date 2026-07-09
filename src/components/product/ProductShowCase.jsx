import { useState } from "react";
import { motion } from "framer-motion";
import showcaseImage from "../../img/product.png";

const tabs = [
  {
    title: "Analytics",
    heading: "Advanced Business Analytics",
    description:
      "Monitor revenue, track KPIs and gain valuable insights through real-time analytics.",
    features: [
      "Real-Time Reporting",
      "Revenue Tracking",
      "Performance Monitoring",
    ],
  },
  {
    title: "Collaboration",
    heading: "Team Collaboration",
    description:
      "Collaborate with your team using shared workspaces, comments and task management.",
    features: ["Shared Workspaces", "Task Assignment", "Team Messaging"],
  },
  {
    title: "Automation",
    heading: "Workflow Automation",
    description:
      "Automate repetitive processes and save time using intelligent workflows.",
    features: ["AI Automation", "Email Triggers", "Smart Notifications"],
  },
  {
    title: "Security",
    heading: "Enterprise Security",
    description:
      "Protect your business data with advanced security and cloud backup.",
    features: ["Encrypted Storage", "Role Permissions", "Cloud Backup"],
  },
];

function ProductShowcase() {
  const [activeTab, setActiveTab] = useState(0);

  return (
    <section id="showcase" className="bg-slate-950 py-24 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-white">
            Powerful Product Showcase
          </h2>

          <p className="text-slate-400 mt-4 max-w-2xl mx-auto">
            Experience how CloudFlow transforms your workflow with intelligent
            tools and automation.
          </p>
        </div>

        {/* Tabs */}

        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {tabs.map((tab, index) => (
            <button
              key={tab.title}
              onClick={() => setActiveTab(index)}
              className={`px-6 py-3 rounded-xl transition-all duration-300
              ${
                activeTab === index
                  ? "bg-cyan-500 text-white"
                  : "bg-slate-900 text-slate-400 hover:bg-slate-800"
              }`}
            >
              {tab.title}
            </button>
          ))}
        </div>

        {/* Content */}

        <motion.div
          key={activeTab}
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="grid lg:grid-cols-2 gap-12 items-center"
        >
          <div>
            <img
              src={showcaseImage}
              alt="Showcase"
              className="rounded-3xl border border-slate-800 shadow-2xl"
            />
          </div>

          <div>
            <h3 className="text-3xl font-bold text-white mb-6">
              {tabs[activeTab].heading}
            </h3>

            <p className="text-slate-400 leading-8 mb-8">
              {tabs[activeTab].description}
            </p>

            <ul className="space-y-4">
              {tabs[activeTab].features.map((item) => (
                <li
                  key={item}
                  className="text-slate-300 flex items-center gap-3"
                >
                  <span className="text-cyan-400">✔</span>
                  {item}
                </li>
              ))}
            </ul>

            <button className="mt-8 bg-cyan-500 hover:bg-cyan-600 px-8 py-3 rounded-xl text-white transition">
              Learn More
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

export default ProductShowcase;
