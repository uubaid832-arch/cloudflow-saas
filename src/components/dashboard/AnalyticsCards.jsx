function AnalyticsCards() {
  const cards = [
    {
      title: "Revenue",
      value: "$12,500",
      growth: "+12%",
    },
    {
      title: "Users",
      value: "2,340",
      growth: "+8%",
    },
    {
      title: "Projects",
      value: "145",
      growth: "+15%",
    },
    {
      title: "Conversion",
      value: "4.8%",
      growth: "+2%",
    },
  ];

  return (
    <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
      {cards.map((card, index) => (
        <div key={index} className="bg-slate-900 p-6 rounded-2xl">
          <h3 className="text-gray-400">{card.title}</h3>

          <p className="text-3xl font-bold mt-3">{card.value}</p>

          <span className="text-green-400">{card.growth}</span>
        </div>
      ))}
    </div>
  );
}

export default AnalyticsCards;
