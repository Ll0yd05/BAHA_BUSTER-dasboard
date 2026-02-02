import React from "react";
import Layout from "@/components/Layout";
import { Search } from "lucide-react";

const Page = () => {
  return (
    <Layout>
      <div className="flex-1 p-8">
        <h1 className="text-3xl font-bold text-gray-800 mb-2">Dashboard</h1>
        <p className="text-gray-600 mb-8">
          Overview of current flood risks and disaster response activities in
          Cebu City.
        </p>

        {/* Map Container */}
        <div className="relative bg-white p-6 rounded-xl shadow-lg mb-8">
          <div className="absolute top-8 left-8 right-8 flex items-center bg-white rounded-lg shadow-md z-10 p-2">
            <Search className="text-gray-400 mr-2" size={20} />
            <input
              type="text"
              placeholder="Search for specific areas or incidents"
              className="flex-1 p-2 outline-none border-none rounded-lg"
            />
          </div>
          {/* Zoom controls placeholder */}
          <div className="absolute bottom-8 right-8 z-10 flex flex-col space-y-2">
            <button className="bg-white p-2 rounded-lg shadow-md hover:bg-gray-100">
              +
            </button>
            <button className="bg-white p-2 rounded-lg shadow-md hover:bg-gray-100">
              -
            </button>
          </div>
          <div className="h-[400px] bg-gray-200 rounded-lg flex items-center justify-center text-gray-500 text-xl">
            Map Placeholder
          </div>
        </div>

        {/* Quick Statistics */}
        <div className="mb-8">
          <h2 className="text-2xl font-semibold text-gray-800 mb-4">
            Quick Statistics
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-white p-6 rounded-xl shadow-lg">
              <h3 className="text-md text-gray-500 mb-2">Active Alerts</h3>
              <p className="text-4xl font-bold text-red-600">5</p>
            </div>
            <div className="bg-white p-6 rounded-xl shadow-lg">
              <h3 className="text-md text-gray-500 mb-2">Areas at Risk</h3>
              <p className="text-4xl font-bold text-orange-500">12</p>
            </div>
            <div className="bg-white p-6 rounded-xl shadow-lg">
              <h3 className="text-md text-gray-500 mb-2">
                Response Teams Deployed
              </h3>
              <p className="text-4xl font-bold text-blue-600">8</p>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default Page;