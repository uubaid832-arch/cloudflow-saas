import { useState } from "react";
import { motion } from "framer-motion";

function Pricing() {
  const [yearly, setYearly] = useState(false);

  const plans = [
    {
      name: "Starter",
      monthly: 19,
      yearly: 15,
      features: [
        "5 Projects",
        "Analytics Dashboard",
        "Email Support",
        "1 GB Storage",
      ],
      popular: false,
    },
    {
      name: "Professional",
      monthly: 49,
      yearly: 39,
      features: [
        "Unlimited Projects",
        "AI Automation",
        "API Access",
        "Priority Support",
      ],
      popular: true,
    },
    {
      name: "Enterprise",
      monthly: null,
      yearly: null,
      features: [
        "Unlimited Everything",
        "Dedicated Manager",
        "Custom Integrations",
        "24/7 Support",
      ],
      popular: false,
    },
  ];

  return (
    <section id="pricing" className="bg-slate-950 py-24 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="text-center">
          <h2 className="text-4xl font-bold text-white">Flexible Pricing</h2>

          <p className="text-slate-400 mt-4">
            Choose a plan that grows with your business.
          </p>
        </div>

        {/* Toggle */}

        <div className="flex justify-center mt-10">
          <div className="bg-slate-900 rounded-full p-1 flex">
            <button
              onClick={() => setYearly(false)}
              className={`px-6 py-2 rounded-full transition ${
                !yearly ? "bg-cyan-500 text-white" : "text-slate-400"
              }`}
            >
              Monthly
            </button>

            <button
              onClick={() => setYearly(true)}
              className={`px-6 py-2 rounded-full transition ${
                yearly ? "bg-cyan-500 text-white" : "text-slate-400"
              }`}
            >
              Yearly
            </button>
          </div>
        </div>

        {/* Cards */}

        <div className="grid lg:grid-cols-3 gap-8 mt-16">
          {plans.map((plan) => (
            <motion.div
              whileHover={{ y: -10 }}
              key={plan.name}
              className={`rounded-3xl border p-8 ${
                plan.popular
                  ? "border-cyan-500 bg-slate-900"
                  : "border-slate-800 bg-slate-900"
              }`}
            >
              {plan.popular && (
                <span className="bg-cyan-500 text-white px-3 py-1 rounded-full text-sm">
                  Most Popular
                </span>
              )}

              <h3 className="text-3xl text-white mt-6 font-bold">
                {plan.name}
              </h3>

              <div className="my-8">
                {plan.monthly ? (
                  <>
                    <span className="text-5xl font-bold text-cyan-400">
                      ${yearly ? plan.yearly : plan.monthly}
                    </span>

                    <span className="text-slate-400">/month</span>
                  </>
                ) : (
                  <span className="text-4xl text-cyan-400 font-bold">
                    Contact Us
                  </span>
                )}
              </div>

              <ul className="space-y-4">
                {plan.features.map((feature) => (
                  <li key={feature} className="text-slate-300">
                    ✔ {feature}
                  </li>
                ))}
              </ul>

              <button className="mt-10 w-full bg-cyan-500 hover:bg-cyan-600 py-3 rounded-xl text-white">
                Get Started
              </button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Pricing;
