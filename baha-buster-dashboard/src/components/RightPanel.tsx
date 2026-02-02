import React from "react";

const RightPanel = () => {
  const alerts = [
    {
      barangay: "Barangay T. Padilla",
      time: "2 mins ago",
      level: "High",
      color: "red",
    },
    {
      barangay: "Barangay Tinago",
      time: "15 mins ago",
      level: "Medium",
      color: "orange",
    },
    {
      barangay: "Barangay Hipodromo",
      time: "25 mins ago",
      level: "Medium",
      color: "orange",
    },
    {
      barangay: "Barangay Lorega",
      time: "45 mins ago",
      level: "Low",
      color: "blue",
    },
    {
      barangay: "Barangay Zapatera",
      time: "1 hour ago",
      level: "Low",
      color: "blue",
    },
    {
      barangay: "Barangay Day-as",
      time: "1.5 hours ago",
      level: "Low",
      color: "blue",
    },
    {
      barangay: "Barangay Kamagayan",
      time: "2 hours ago",
      level: "Low",
      color: "blue",
    },
  ];

  const getColorClasses = (level: string) => {
    switch (level) {
      case "High":
        return "bg-red-100 text-red-700";
      case "Medium":
        return "bg-orange-100 text-orange-700";
      case "Low":
        return "bg-blue-100 text-blue-700";
      default:
        return "bg-gray-100 text-gray-700";
    }
  };

  const getBadgeColorClasses = (level: string) => {
    switch (level) {
      case "High":
        return "bg-red-500 text-white";
      case "Medium":
        return "bg-orange-500 text-white";
      case "Low":
        return "bg-blue-500 text-white";
      default:
        return "bg-gray-500 text-white";
    }
  };

  return (
    <div className="w-80 bg-white border-l border-gray-200 shadow-md rounded-xl m-4 p-6 overflow-y-auto">
      <h2 className="text-xl font-semibold text-gray-800 mb-4">
        Real-Time Alerts
      </h2>
      <ul className="space-y-4">
        {alerts.map((alert, index) => (
          <li
            key={index}
            className={`flex flex-col p-4 rounded-xl shadow-sm ${getColorClasses(
              alert.level
            )}`}
          >
            <div className="flex justify-between items-center mb-1">
              <p className="font-semibold text-gray-800">{alert.barangay}</p>
              <span
                className={`px-3 py-1 text-xs font-bold rounded-full ${getBadgeColorClasses(
                  alert.level
                )}`}
              >
                {alert.level}
              </span>
            </div>
            <p className="text-sm text-gray-600">{alert.time}</p>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default RightPanel;