import React, { useState } from "react";
import InteractiveEcoStory from "./InteractiveEcoStory";
import ClimateData from "./ClimateData";
export function ExploreSection() {
  const [activePage, setActivePage] = useState("explore");

  const exploreItems = [
    { title: "Environmental News", description: "Stay updated...", icon: "📰", color: "bg-blue-500", page: "eco-story" },
    { title: "Interactive Maps", description: "Explore environmental data...", icon: "🗺️", color: "bg-green-500", page: "maps" },
    { title: "Virtual Field Trips", description: "Take virtual tours...", icon: "🏞️", color: "bg-purple-500", page: "field-trips" },
    { title: "Eco Calculator", description: "Calculate your impact...", icon: "🧮", color: "bg-orange-500", page: "calculator" },
    { title: "Species Explorer", description: "Learn about biodiversity...", icon: "🦋", color: "bg-pink-500", page: "species" },
    { title: "Climate Data", description: "Visualize climate change...", icon: "📊", color: "bg-red-500", page: "climate" }
  ];

  // If activePage is "eco-story", render that component
  if (activePage === "eco-story") {
    return <InteractiveEcoStory />;
  }
  if (activePage === "climate") {
  return <ClimateData />;
}


  return (
    <div>
      <h1 className="text-3xl font-bold mb-6">Explore</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {exploreItems.map((item, index) => (
          <div key={index} className="bg-white rounded-xl shadow-lg overflow-hidden">
            <div className={`h-32 ${item.color} flex items-center justify-center`}>
              <span className="text-4xl">{item.icon}</span>
            </div>
            <div className="p-6">
              <h3 className="text-xl font-semibold mb-2">{item.title}</h3>
              <p className="text-gray-600 mb-4">{item.description}</p>
              <button
                onClick={() => setActivePage(item.page)}
                className="w-full bg-gray-100 hover:bg-gray-200 py-2 rounded-lg font-semibold"
              >
                Explore
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
