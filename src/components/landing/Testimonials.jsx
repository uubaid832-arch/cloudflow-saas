function Testimonials() {
  const testimonials = [
    {
      name: "Sarah Johnson",
      company: "TechNova",
      review: "CloudFlow increased our team productivity by 40%.",
    },
    {
      name: "Ali Khan",
      company: "Digital Hub",
      review: "Excellent dashboard and analytics tools.",
    },
    {
      name: "Michael Brown",
      company: "StartUpX",
      review: "The onboarding experience is incredibly smooth.",
    },
  ];

  return (
    <section className="py-24 px-6 bg-slate-950">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl font-bold text-center mb-16">
          What Customers Say
        </h2>

        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((item, index) => (
            <div
              key={index}
              className="bg-slate-900 p-8 rounded-2xl  transition
    duration-300
    hover:scale-105"
            >
              <p className="text-yellow-400 mb-4">★★★★★</p>

              <p className="text-gray-300">"{item.review}"</p>

              <h4 className="mt-6 font-bold">{item.name}</h4>

              <span className="text-gray-500">{item.company}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Testimonials;
