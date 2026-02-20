import React, { useEffect, useState } from "react";
import { Home, Users, Settings, LogOut, UserCog, Menu, X } from "lucide-react";
import API from "../api"; // Axios instance

const Dashboard = () => {
  const [activeTab, setActiveTab] = useState("dashboard");
  const [collapsed, setCollapsed] = useState(false);
  const [stats, setStats] = useState({
    totalRegisteredVisitors: 0,
    residents: 0,
    totalVisitorRequests: 0,
    pendingRequests: 0,
  });
  const [visitors, setVisitors] = useState([]);
  const [loading, setLoading] = useState(true);
  const [adminOpen, setAdminOpen] = useState(false); // Admin panel toggle

  useEffect(() => {
    if (activeTab === "dashboard") {
      const fetchData = async () => {
        try {
          setLoading(true);
          const [statsRes, visitorsRes] = await Promise.all([
            API.get("/dashboard/stats"),
            API.get("/visitor/recent-visitors"),
          ]);
          setStats(statsRes.data);
          setVisitors(visitorsRes.data);
        } catch (err) {
          console.error("Failed to fetch dashboard data", err);
        } finally {
          setLoading(false);
        }
      };
      fetchData();
    }
  }, [activeTab]);

  const handleLogout = () => {
    console.log("Logging out...");
  };

  const navItems = [
    { id: "dashboard", label: "Dashboard", icon: <Home size={20} /> },
    { id: "users", label: "Users", icon: <Users size={20} /> },
    { id: "settings", label: "Settings", icon: <Settings size={20} /> },
  ];

  return (
    <div className="flex bg-gray-100 min-h-screen">
      {/* Sidebar */}
      <aside
        className={`transition-all duration-300 bg-white shadow-lg p-5 ${
          collapsed ? "w-20" : "w-52"
        } flex flex-col justify-between`}
      >
        <div>
          <div className="flex justify-between items-center mb-8">
            <button
              onClick={() => setCollapsed(!collapsed)}
              className="p-[0.6em]! text-white bg-gradient-to-r from-purple-500 to-blue-500 hover:from-purple-600 hover:to-blue-600 rounded"
            >
              <Menu />
            </button>
          </div>
          <nav className="space-y-4">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`w-full flex items-center ${
                  collapsed ? "justify-center" : "justify-start space-x-3"
                } text-left px-2 py-2 rounded-md transition-all duration-200 ${
                  activeTab === item.id
                    ? "!text-white bg-gradient-to-r from-purple-500 to-blue-500"
                    : "text-gray-700 hover:text-blue-600"
                }`}
              >
                {item.icon}
                {!collapsed && <span>{item.label}</span>}
              </button>
            ))}
          </nav>
        </div>
        <button
          onClick={handleLogout}
          className={`flex items-center ${
            collapsed ? "justify-center" : "space-x-2"
          } text-white bg-gradient-to-r from-purple-500 to-blue-500 px-3 py-2 rounded-md`}
        >
          <LogOut size={20} />
          {!collapsed && <span>Logout</span>}
        </button>
      </aside>

      {/* Main Content */}
      <div className="flex-1 flex flex-col relative overflow-hidden">
        <header className="h-16 bg-white shadow-md flex items-center justify-end px-5">
          <div className="flex items-center space-x-3">
            <button
              onClick={() => setAdminOpen(true)}
              className="flex items-center bg-gradient-to-r from-purple-500 to-blue-500 hover:from-purple-600 hover:to-blue-600 space-x-2 text-white px-3 py-2 rounded transition"
            >
              <UserCog size={20} />
              <span>Admin</span>
            </button>
          </div>
        </header>

        <main className="p-5 space-y-5 relative flex-1">
          {/* Admin panel sliding inside dashboard */}
          <div
            className={`absolute top-0 right-0 h-full bg-gradient-to-r from-purple-500 to-blue-500 shadow-lg w-80 p-5 transform transition-transform duration-300 z-20 ${
              adminOpen ? "translate-x-0" : "translate-x-full"
            }`}
          >
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-lg font-bold text-white">Admin Controls</h2>
              <button
                onClick={() => setAdminOpen(false)}
                className="text-gray-200 hover:text-red-400"
              >
                <X size={24} className="text-black  "/>
              </button>
            </div>
            <ul className="space-y-3">
              <li className="p-2 bg-white rounded-md hover:bg-gray-200 cursor-pointer text-gray-700">
                Manage Roles
              </li>
              <li className="p-2 bg-white rounded-md hover:bg-gray-200 cursor-pointer text-gray-700">
                View Logs
              </li>
              <li className="p-2 bg-white rounded-md hover:bg-gray-200 cursor-pointer text-gray-700">
                System Settings
              </li>
            </ul>
          </div>

          {/* Dashboard content */}
          {activeTab === "dashboard" && (
            <>
              {loading ? (
                <div className="flex justify-center items-center h-64">
                  <div className="w-12 h-12 border-4 border-blue-500 border-dashed rounded-full animate-spin"></div>
                </div>
              ) : (
                <>
                  <h2 className="text-2xl font-semibold text-gray-800">
                    Overview
                  </h2>
                  <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-5">
                    <Card
                      title="Registered Visitors"
                      value={stats.totalRegisteredVisitors}
                      color="text-blue-600"
                    />
                    <Card
                      title="Residents"
                      value={stats.residents}
                      color="text-green-600"
                    />
                    <Card
                      title="Visitor Requests"
                      value={stats.totalVisitorRequests}
                      color="text-orange-600"
                    />
                    <Card
                      title="Pending Requests"
                      value={stats.pendingRequests}
                      color="text-purple-600"
                    />
                  </div>

                  <RecentVisitors visitors={visitors} />
                </>
              )}
            </>
          )}

          {activeTab === "users" && (
            <div className="bg-red-500 p-5 rounded-xl shadow">
              <h2 className="text-xl font-semibold text-gray-800 mb-4">
                Users Management
              </h2>
              <p className="text-gray-600">
                You can add user management features here.
              </p>
            </div>
          )}

          {activeTab === "settings" && (
            <div className="bg-white p-5 rounded-xl shadow">
              <h2 className="text-xl font-semibold text-gray-800 mb-4">
                Settings
              </h2>
              <p className="text-gray-600">
                Settings related content can go here.
              </p>
            </div>
          )}
        </main>
      </div>
    </div>
  );
};

// Card component
const Card = ({ title, value, color }) => (
  <div className="bg-white p-5 rounded-xl shadow hover:shadow-lg transition">
    <h3 className="text-gray-500 text-sm">{title}</h3>
    <p className={`text-3xl font-bold ${color}`}>{value}</p>
  </div>
);

// Recent Visitors Table component
const RecentVisitors = ({ visitors }) => (
  <div className="bg-white rounded-xl shadow p-5">
    <h3 className="text-lg font-bold mb-3 text-gray-700">Recent Visitors</h3>
    <table className="w-full border-collapse">
      <thead>
        <tr className="bg-gray-100 text-gray-600">
          <th className="p-2 text-left">Name</th>
          <th className="p-2 text-left">Phone</th>
          <th className="p-2 text-left">Status</th>
        </tr>
      </thead>
      <tbody>
        {visitors.length > 0 ? (
          visitors.map((v) => (
            <tr key={v._id} className="border-t">
              <td className="p-2 text-black text-left">{v.name}</td>
              <td className="p-2 text-black text-left">{v.phone}</td>
              <td
                className={`p-2 ${
                  v.status === "approved"
                    ? "text-green-600 text-left"
                    : v.status === "pending"
                    ? "text-yellow-600 text-left"
                    : "text-red-600"
                }`}
              >
                {v.status}
              </td>
            </tr>
          ))
        ) : (
          <tr>
            <td colSpan="3" className="p-3 text-center text-gray-500">
              No visitors found
            </td>
          </tr>
        )}
      </tbody>
    </table>
  </div>
);

export default Dashboard;
