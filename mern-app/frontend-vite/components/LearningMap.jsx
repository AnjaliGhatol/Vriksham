// LearningMap.jsx

import React, { useState, useEffect } from "react";
import { LevelNode } from "./LevelNode";
import { StepModal } from "./StepModal";
import { SoalaCharacter } from "./SoalaCharacter";

// Dummy levels data
const LEVELS_DATA = [
  {
    id: 1,
    title: "Waste Basics",
    description: "Learn the fundamentals of waste and its impact",
    color: "bg-green-500",
    icon: "🗑️",
    position: { x: 50, y: 80 },
  },
  {
    id: 2,
    title: "Sorting & Categories",
    description: "Master the art of waste separation",
    color: "bg-blue-500",
    icon: "♻️",
    position: { x: 20, y: 60 },
  },
  {
    id: 3,
    title: "Reduce & Reuse",
    description: "Discover ways to minimize waste creation",
    color: "bg-purple-500",
    icon: "🔄",
    position: { x: 80, y: 40 },
  },
  {
    id: 4,
    title: "Composting Magic",
    description: "Transform organic waste into garden gold",
    color: "bg-orange-500",
    icon: "🌱",
    position: { x: 30, y: 20 },
  },
  {
    id: 5,
    title: "Eco Champion",
    description: "Become a waste management expert",
    color: "bg-yellow-500",
    icon: "👑",
    position: { x: 70, y: 5 },
  },
];

// Dummy initial progress
const INITIAL_PROGRESS = {
  currentLevel: 1,
  currentStep: 1,
  completedLevels: [],
  completedSteps: [],
  totalPoints: 0,
};

export function LearningMap() {
  const [progress, setProgress] = useState(null);
  const [selectedLevel, setSelectedLevel] = useState(null);
  const [selectedStep, setSelectedStep] = useState(null);

  // Simulate loading user progress
  useEffect(() => {
    setTimeout(() => {
      setProgress(INITIAL_PROGRESS);
    }, 800); // fake loading spinner
  }, []);

  if (!progress) {
    return (
      <div className="flex justify-center items-center min-h-[400px]">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-green-600"></div>
      </div>
    );
  }

  const handleLevelClick = (levelId) => {
    setSelectedLevel(levelId);
    setSelectedStep(1);
  };

  const closeModal = () => {
    setSelectedLevel(null);
    setSelectedStep(null);
  };

  return (
    <div className="relative">
      {/* Progress Header */}
      <div className="bg-white rounded-lg shadow-lg p-6 mb-8">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <SoalaCharacter
              mood="happy"
              size="large"
              message={`Great job! You're on level ${progress.currentLevel}!`}
            />
            <div>
              <h2 className="text-2xl font-bold text-gray-800">Your Progress</h2>
              <p className="text-gray-600">
                Level {progress.currentLevel} • {progress.totalPoints} points earned
              </p>
            </div>
          </div>
          <div className="text-right">
            <div className="text-3xl font-bold text-green-600">{progress.totalPoints}</div>
            <div className="text-sm text-gray-500">Total Points</div>
          </div>
        </div>
      </div>

      {/* Learning Map */}
      <div className="bg-white rounded-lg shadow-lg p-8 min-h-[600px] relative overflow-hidden">
        {/* Background decorations */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-10 left-10 text-6xl">🌳</div>
          <div className="absolute top-20 right-20 text-4xl">🦋</div>
          <div className="absolute bottom-20 left-20 text-5xl">🌸</div>
          <div className="absolute bottom-10 right-10 text-4xl">🍃</div>
        </div>

        {/* Path connections */}
        <svg className="absolute inset-0 w-full h-full pointer-events-none">
          {LEVELS_DATA.slice(0, -1).map((level, index) => {
            const current = level.position;
            const next = LEVELS_DATA[index + 1].position;
            return (
              <path
                key={`path-${level.id}`}
                d={`M ${current.x}% ${current.y}% Q ${
                  (current.x + next.x) / 2
                }% ${(current.y + next.y) / 2 - 10}% ${next.x}% ${next.y}%`}
                stroke="#10b981"
                strokeWidth="4"
                fill="none"
                strokeDasharray="10,5"
                className="opacity-30"
              />
            );
          })}
        </svg>

        {/* Level nodes */}
        {LEVELS_DATA.map((level) => (
          <LevelNode
            key={level.id}
            level={level}
            progress={progress}
            onClick={() => handleLevelClick(level.id)}
          />
        ))}
      </div>

      {/* Step Modal */}
      {selectedLevel && selectedStep && (
        <StepModal
          level={selectedLevel}
          step={selectedStep}
          onClose={closeModal}
          onNextStep={(nextStep) => setSelectedStep(nextStep)}
        />
      )}
    </div>
  );
}
