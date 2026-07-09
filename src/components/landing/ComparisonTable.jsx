function ComparisonTable() {
  return (
    <section className="bg-slate-900 py-24 px-6">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl font-bold text-center text-white">
          Compare Plans
        </h2>

        <div className="overflow-x-auto mt-14">
          <table className="w-full border border-slate-800 rounded-3xl overflow-hidden">
            <thead className="bg-slate-800">
              <tr>
                <th className="p-5 text-left text-white">Features</th>

                <th className="p-5 text-white">Starter</th>

                <th className="p-5 text-white">Professional</th>

                <th className="p-5 text-white">Enterprise</th>
              </tr>
            </thead>

            <tbody>
              {[
                ["Analytics", "✔", "✔", "✔"],
                ["AI Automation", "✖", "✔", "✔"],
                ["Unlimited Projects", "✖", "✔", "✔"],
                ["API Access", "✖", "✔", "✔"],
                ["Cloud Backup", "✔", "✔", "✔"],
                ["Priority Support", "✖", "✔", "✔"],
                ["Dedicated Manager", "✖", "✖", "✔"],
                ["Unlimited Users", "✖", "25", "Unlimited"],
              ].map((row) => (
                <tr
                  key={row[0]}
                  className="border-t border-slate-800 hover:bg-slate-800 transition"
                >
                  <td className="p-5 text-slate-300">{row[0]}</td>

                  <td className="text-center text-slate-300">{row[1]}</td>

                  <td className="text-center text-slate-300">{row[2]}</td>

                  <td className="text-center text-slate-300">{row[3]}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}

export default ComparisonTable;
