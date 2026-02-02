import React from "react";
import {
  LayoutDashboard,
  Bell,
  FileText,
  BookOpen,
  Settings,
} from "lucide-react";

const Sidebar = () => {
  const navigation = [
    { name: "Dashboard", href: "#", icon: LayoutDashboard, current: true },
    { name: "Alerts", href: "#", icon: Bell, current: false },
    { name: "Reports", href: "#", icon: FileText, current: false },
    { name: "Resources", href: "#", icon: BookOpen, current: false },
    { name: "Settings", href: "#", icon: Settings, current: false },
  ];

  return (
    <div className="flex flex-col w-64 bg-white border-r border-gray-200 shadow-md rounded-xl m-4">
      <div className="p-4 border-b border-gray-200">
        <h1 className="text-2xl font-bold text-blue-600">Baha-Buster</h1>
        <p className="text-sm text-gray-500">Cebu City Flood Control</p>
      </div>
      <nav className="flex-1 px-4 py-6 space-y-2">
        {navigation.map((item) => (
          <a
            key={item.name}
            href={item.href}
            className={`flex items-center p-3 text-sm font-medium rounded-xl transition-colors duration-200 ${
              item.current
                ? "bg-gradient-to-r from-blue-600 to-blue-800 text-white shadow-lg"
                : "text-gray-700 hover:bg-gray-100 hover:text-blue-600"
            }`}
          >
            <item.icon className="mr-3 h-5 w-5" />
            {item.name}
          </a>
        ))}
      </nav>
    </div>
  );
};

export default Sidebar;