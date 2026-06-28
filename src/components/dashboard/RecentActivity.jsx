function RecentActivity() {
  const activities = [
    "John created a project",
    "Sarah upgraded her plan",
    "Ali invited team members",
    "Ahmed completed onboarding",
    "Emma generated analytics report",
  ];

  return (
    <div className="bg-slate-900 p-6 rounded-2xl">
      <h2 className="text-2xl font-bold mb-6">Recent Activity</h2>

      <div className="space-y-4">
        {activities.map((activity, index) => (
          <div key={index} className="border-b border-slate-800 pb-3">
            {activity}
          </div>
        ))}
      </div>
    </div>
  );
}

export default RecentActivity;
