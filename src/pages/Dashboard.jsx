import Sidebar from "../components/dashboard/Sidebar";
import AnalyticsCards from "../components/dashboard/AnalyticsCards";
import RecentActivity from "../components/dashboard/RecentActivity";
import UserProfile from "../components/dashboard/UserProfile";

function Dashboard() {
  return (
    <div className="min-h-screen bg-slate-950 text-white flex">
      <Sidebar />

      <main className="flex-1 p-6">
        <h1 className="text-4xl font-bold mb-8">Dashboard</h1>

        <AnalyticsCards />

        <div className="grid lg:grid-cols-3 gap-6 mt-8">
          <div className="lg:col-span-2">
            <RecentActivity />
          </div>

          <div>
            <UserProfile />
          </div>
        </div>
      </main>
    </div>
  );
}

export default Dashboard;
