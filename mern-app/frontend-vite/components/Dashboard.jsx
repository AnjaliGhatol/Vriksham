import React, { useState } from "react";
import { LearnSection } from "./LearnSection";
import { ExploreSection } from "./ExploreSection";
import { ProfileSection } from "./ProfileSection";
import { CarbonTracker } from "./CarbonTracker";
import { ChallengesSection } from "./ChallengesSection";
import { Social } from "./Social";

export function Dashboard() {
  const [activeSection, setActiveSection] = useState("learn");

  // Mock current user data
  const currentUser = {
    name: "Student",
    profile: {
      level: 3,
      totalPoints: 120,
    },
  };

  // Updated navigation items: added Social at the end
  const navigationItems = [
    { id: "learn", label: "Learn", icon: "📚" },
    { id: "explore", label: "Explore", icon: "🔍" },
    { id: "profile", label: "Profile", icon: "👤" },
    { id: "carbon", label: "Carbon Tracker", icon: "🌱" },
    { id: "challenges", label: "Challenges", icon: "🏆" },
    { id: "social", label: "Social", icon: "💬" }, // New item
  ];

  return (
    <div className="flex h-screen bg-gray-50">
      {/* Sidebar */}
      <div className="w-64 bg-white shadow-lg flex flex-col justify-between">
        <div>
          <div className="p-6 border-b">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center text-xl">
                🌱
              </div>
              <div>
                <h3 className="font-semibold text-gray-800">
                  {currentUser.name}
                </h3>
                <p className="text-sm text-gray-500">
                  Level {currentUser.profile.level} • {currentUser.profile.totalPoints} pts
                </p>
              </div>
            </div>
          </div>

          <nav className="p-4">
            {navigationItems.map((item) => (
              <button
                key={item.id}
                onClick={() => setActiveSection(item.id)}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg mb-2 transition-colors ${
                  activeSection === item.id
                    ? "bg-green-100 text-green-700 font-semibold"
                    : "text-gray-600 hover:bg-gray-100"
                }`}
              >
                <span className="text-xl">{item.icon}</span>
                {item.label}
              </button>
            ))}
          </nav>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 overflow-auto">
        <div className="p-8">
          {activeSection === "learn" && <LearnSection />}
          {activeSection === "explore" && <ExploreSection />}
          {activeSection === "profile" && <ProfileSection />}
          {activeSection === "carbon" && <CarbonTracker />}
          {activeSection === "challenges" && <ChallengesSection />}
          {activeSection === "social" && <Social />}
        </div>
      </div>
    </div>
  );
}
