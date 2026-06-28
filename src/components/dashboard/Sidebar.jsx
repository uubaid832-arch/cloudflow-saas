import {
  FaChartBar,
  FaFolder,
  FaUsers,
  FaCog,
  FaSignOutAlt,
} from "react-icons/fa";

function Sidebar() {
  return (
    <aside className="w-64 min-h-screen bg-slate-900 p-6 hidden md:block">
      <h2 className="text-2xl font-bold text-cyan-400 mb-10">CloudFlow</h2>

      <nav className="space-y-6">
        <div className="flex items-center gap-3">
          <FaChartBar />
          Dashboard
        </div>

        <div className="flex items-center gap-3">
          <FaFolder />
          Projects
        </div>

        <div className="flex items-center gap-3">
          <FaUsers />
          Team
        </div>

        <div className="flex items-center gap-3">
          <FaCog />
          Settings
        </div>

        <div className="flex items-center gap-3 text-red-400">
          <FaSignOutAlt />
          Logout
        </div>
      </nav>
    </aside>
  );
}

export default Sidebar;
