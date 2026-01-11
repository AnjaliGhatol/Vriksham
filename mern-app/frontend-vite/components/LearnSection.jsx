// LearnSection.jsx
import React, { useState } from "react";

import { LearningMap } from "./LearningMap";


const DUMMY_MODULES = [
  {
    _id: 1,
    title: "Waste Management",
    description: "Learn about proper waste disposal and recycling",
    icon: "📒",
    color: "bg-yellow-100",
    difficulty: "beginner",
    points: 10,
    progress: null,
  },
  {
    _id: 2,
    title: "Water Management",
    description: "Discover water conservation techniques",
    icon: "💧",
    color: "bg-blue-100",
    difficulty: "beginner",
    points: 12,
    progress: null,
  },
  {
    _id: 3,
    title: "Climate Change",
    description: "Understand climate change and its impacts",
    icon: "🌍",
    color: "bg-green-100",
    difficulty: "intermediate",
    points: 15,
    progress: {
      completedSteps: 3,
      totalSteps: 5,
      completed: false,
    },
  },
];

export function LearnSection() {
  const [modules, setModules] = useState(DUMMY_MODULES);
  const [selectedModule, setSelectedModule] = useState(null);
  const [startGame, setStartGame] = useState(false); // ✅ Track if game started

  const handleSeedModules = () => {
    setModules(DUMMY_MODULES);
    alert("Modules loaded!");
  };

  // ✅ If game started, show Game component
  if (startGame && selectedModule?.title === "Waste Management") {
    return <LearningMap onBack={() => setStartGame(false)} />;
  }

  if (selectedModule) {
    return (
      <div className="p-8 bg-white rounded-xl shadow-lg">
        <button
          className="mb-6 text-blue-600 font-bold"
          onClick={() => setSelectedModule(null)}
        >
          ← Back
        </button>
        <h2 className="text-2xl font-bold">{selectedModule.title}</h2>
        <p className="mb-4">{selectedModule.description}</p>
        <div className="text-5xl mb-4">{selectedModule.icon}</div>
        <span className="px-3 py-1 rounded-full text-sm bg-green-100 text-green-700">
          {selectedModule.difficulty}
        </span>
        <span className="ml-3 text-sm text-gray-500">
          {selectedModule.points} pts
        </span>

        {/* ✅ Start Learning button opens Game for Waste Management */}
        {!selectedModule.progress && selectedModule.title === "Waste Management" && (
          <button
            onClick={() => setStartGame(true)}
            className="w-full mt-6 bg-green-500 hover:bg-green-600 text-white py-2 rounded-lg font-semibold transition-colors"
          >
            Start Learning
          </button>
        )}
      </div>
    );
  }

  return (
    <div>
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-3xl font-bold text-gray-800 mb-2">
            Learning Modules
          </h1>
          <p className="text-gray-600">
            Choose a module to start your environmental learning journey
          </p>
        </div>
        {(!modules || modules.length === 0) && (
          <button
            onClick={handleSeedModules}
            className="bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded-lg"
          >
            Load Modules
          </button>
        )}
      </div>

      {modules && modules.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {modules.map((module) => (
            <div
              key={module._id}
              className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow cursor-pointer"
              onClick={() => setSelectedModule(module)}
            >
              <div
                className={`h-32 ${module.color} flex items-center justify-center`}
              >
                <span className="text-4xl">{module.icon}</span>
              </div>
              <div className="p-6">
                <h3 className="text-xl font-semibold text-gray-800 mb-2">
                  {module.title}
                </h3>
                <p className="text-gray-600 mb-4">{module.description}</p>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="text-center py-12">
          <div className="text-6xl mb-4">📚</div>
          <h3 className="text-xl font-semibold text-gray-700 mb-2">
            No modules available
          </h3>
          <p className="text-gray-500">
            Click "Load Modules" to get started with learning!
          </p>
        </div>
      )}
    </div>
  );
}
