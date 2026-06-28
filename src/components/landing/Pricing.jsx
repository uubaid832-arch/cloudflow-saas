function Pricing() {
  const plans = [
    {
      title: "Starter",
      price: "$9",
      features: ["5 Projects", "10 Users", "Email Support"],
    },
    {
      title: "Professional",
      price: "$29",
      popular: true,
      features: [
        "Unlimited Projects",
        "Analytics Dashboard",
        "Priority Support",
      ],
    },
    {
      title: "Enterprise",
      price: "$99",
      features: [
        "Everything Included",
        "Dedicated Manager",
        "Advanced Security",
      ],
    },
  ];

  return (
    <section id="pricing" className="py-24 px-6">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-4xl font-bold text-center mb-16">Pricing Plans</h2>

        <div className="grid md:grid-cols-3 gap-8">
          {plans.map((plan, index) => (
            <div
              key={index}
              className={`rounded-2xl p-8 border  transition
    duration-300
    hover:scale-105
              ${
                plan.popular
                  ? "border-cyan-400 bg-slate-900"
                  : "border-slate-800 bg-slate-950"
              }`}
            >
              {plan.popular && (
                <span className="bg-cyan-500 px-3 py-1 rounded-full text-sm">
                  Most Popular
                </span>
              )}

              <h3 className="text-2xl font-bold mt-4">{plan.title}</h3>

              <p className="text-5xl font-bold my-6">
                {plan.price}
                <span className="text-lg">/month</span>
              </p>

              <ul className="space-y-3 mb-8">
                {plan.features.map((f, i) => (
                  <li key={i}>✓ {f}</li>
                ))}
              </ul>

              <button className="w-full bg-cyan-500 py-3 rounded-lg">
                Choose Plan
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Pricing;
