import React, { useState } from "react";
import { SoalaCharacter } from "../SoalaCharacter";

const LEVEL_CONTENT = {
  1: {
    title: "Understanding Waste",
    sections: [
      {
        title: "What is Waste?",
        content:
          "Waste is any material that is no longer needed or wanted. Every day, we create different types of waste from our daily activities.",
        visual: "🗑️",
      },
      {
        title: "Types of Waste",
        content:
          "There are many types: organic waste (food scraps), recyclables (paper, plastic), hazardous waste (batteries), and general waste.",
        visual: "♻️",
      },
      {
        title: "Environmental Impact",
        content:
          "Poor waste management can pollute our air, water, and soil. It affects wildlife and contributes to climate change.",
        visual: "🌍",
      },
    ],
  },
  2: {
    title: "Waste Sorting Mastery",
    sections: [
      {
        title: "The Sorting System",
        content:
          "Different materials need different treatment. Sorting helps ensure waste goes to the right place for proper processing.",
        visual: "📦",
      },
      {
        title: "Color-Coded Bins",
        content:
          "Green for organic, Blue for recyclables, Red for hazardous, and Black for general waste. Each color has a purpose!",
        visual: "🎨",
      },
      {
        title: "Common Mistakes",
        content:
          "Mixing wet and dry waste, putting electronics in general bins, or contaminating recyclables with food waste.",
        visual: "❌",
      },
    ],
  },
  3: {
    title: "Reduce & Reuse Strategies",
    sections: [
      {
        title: "The 3 R's Hierarchy",
        content:
          "Reduce comes first - use less. Then Reuse - find new purposes. Finally Recycle - process into new materials.",
        visual: "🔄",
      },
      {
        title: "Smart Shopping",
        content:
          "Choose products with less packaging, buy in bulk, bring reusable bags, and select durable items over disposable ones.",
        visual: "🛍️",
      },
      {
        title: "Creative Reusing",
        content:
          "Glass jars become storage containers, old clothes become cleaning rags, and cardboard boxes become organizers.",
        visual: "💡",
      },
    ],
  },
  4: {
    title: "Composting Magic",
    sections: [
      {
        title: "What is Composting?",
        content:
          "Composting is nature's way of recycling organic matter into nutrient-rich soil amendment called compost.",
        visual: "🌱",
      },
      {
        title: "What Can Be Composted?",
        content:
          "Fruit and vegetable scraps, coffee grounds, eggshells, yard trimmings, and paper. Avoid meat, dairy, and oils.",
        visual: "🥬",
      },
      {
        title: "The Composting Process",
        content:
          "Microorganisms break down organic matter with the right balance of carbon, nitrogen, air, and moisture.",
        visual: "⚗️",
      },
    ],
  },
  5: {
    title: "Becoming an Eco Champion",
    sections: [
      {
        title: "Advanced Strategies",
        content:
          "Zero waste lifestyle, circular economy principles, and sustainable consumption patterns for maximum environmental impact.",
        visual: "👑",
      },
      {
        title: "Community Leadership",
        content:
          "Organize neighborhood cleanups, start composting programs, educate others, and advocate for better waste policies.",
        visual: "🤝",
      },
      {
        title: "Innovation & Technology",
        content:
          "Explore new technologies like biodegradable materials, waste-to-energy systems, and smart waste management solutions.",
        visual: "🚀",
      },
    ],
  },
};

export function LearnStep({ level, onComplete }) {
  const [currentSection, setCurrentSection] = useState(0);
  const content = LEVEL_CONTENT[level];
  const section = content.sections[currentSection];

  const handleNext = () => {
    if (currentSection < content.sections.length - 1) {
      setCurrentSection(currentSection + 1);
    } else {
      onComplete();
    }
  };

  const handlePrevious = () => {
    if (currentSection > 0) {
      setCurrentSection(currentSection - 1);
    }
  };

  return (
    <div className="max-w-2xl mx-auto">
      <div className="text-center mb-8">
        <h2 className="text-3xl font-bold text-gray-800 mb-2">{content.title}</h2>
        <div className="flex justify-center gap-2">
          {content.sections.map((_, index) => (
            <div
              key={index}
              className={`w-3 h-3 rounded-full ${
                index === currentSection ? "bg-green-500" : "bg-gray-300"
              }`}
            />
          ))}
        </div>
      </div>

      <div className="bg-gradient-to-br from-green-50 to-blue-50 rounded-lg p-8 mb-6">
        <div className="text-center mb-6">
          <div className="text-6xl mb-4">{section.visual}</div>
          <h3 className="text-2xl font-bold text-gray-800 mb-4">{section.title}</h3>
        </div>

        <div className="bg-white rounded-lg p-6 shadow-sm">
          <p className="text-lg text-gray-700 leading-relaxed">{section.content}</p>
        </div>
      </div>

      <div className="flex items-center justify-between">
        <button
          onClick={handlePrevious}
          disabled={currentSection === 0}
          className="px-6 py-3 bg-gray-200 text-gray-700 rounded-lg font-semibold disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-300 transition-colors"
        >
          Previous
        </button>

        <SoalaCharacter
          mood="thinking"
          size="medium"
          message={
            currentSection === content.sections.length - 1
              ? "Ready for the quiz?"
              : "Keep learning!"
          }
        />

        <button
          onClick={handleNext}
          className="px-6 py-3 bg-green-600 text-white rounded-lg font-semibold hover:bg-green-700 transition-colors"
        >
          {currentSection === content.sections.length - 1 ? "Complete" : "Next"}
        </button>
      </div>
    </div>
  );
}
