import React from "react";
import { SoalaCharacter } from "../SoalaCharacter";

const LEVEL_REWARDS = {
  1: {
    title: "Waste Warrior Badge",
    description: "You've mastered the basics of waste management!",
    badge: "🏆",
    achievements: [
      "Learned about different types of waste",
      "Understood environmental impact",
      "Completed your first sorting challenge"
    ],
    tip: "Remember: Every small action counts toward a cleaner planet!"
  },
  2: {
    title: "Sorting Specialist Certificate",
    description: "You're now an expert at waste categorization!",
    badge: "🎖️",
    achievements: [
      "Mastered the color-coded bin system",
      "Learned proper sorting techniques",
      "Avoided common sorting mistakes"
    ],
    tip: "Share your sorting knowledge with friends and family!"
  },
  3: {
    title: "Reduction Champion Medal",
    description: "You've unlocked the power of reduce and reuse!",
    badge: "🥇",
    achievements: [
      "Understood the 3 R's hierarchy",
      "Learned smart shopping strategies",
      "Discovered creative reusing ideas"
    ],
    tip: "Challenge yourself to reduce waste by 25% this week!"
  },
  4: {
    title: "Composting Master Crown",
    description: "You've become a composting wizard!",
    badge: "👑",
    achievements: [
      "Learned the science of composting",
      "Identified compostable materials",
      "Understood the composting process"
    ],
    tip: "Start your own compost bin and watch waste become treasure!"
  },
  5: {
    title: "Eco Champion Supreme",
    description: "You're now a complete waste management expert!",
    badge: "🌟",
    achievements: [
      "Mastered advanced waste strategies",
      "Learned community leadership skills",
      "Explored innovative technologies"
    ],
    tip: "Use your knowledge to inspire others and create lasting change!"
  }
};

export function RewardStep({ level, onComplete }) {
  const reward = LEVEL_REWARDS[level];

  return (
    <div className="max-w-2xl mx-auto text-center">
      <div className="mb-8">
        <SoalaCharacter 
          mood="celebrating" 
          size="large"
          message="Congratulations! You've earned a special reward!"
        />
      </div>

      <div className="bg-gradient-to-br from-yellow-50 to-orange-50 rounded-lg p-8 mb-6 border-4 border-yellow-300">
        <div className="text-8xl mb-4">{reward.badge}</div>
        <h2 className="text-3xl font-bold text-gray-800 mb-2">{reward.title}</h2>
        <p className="text-lg text-gray-600 mb-6">{reward.description}</p>
        
        <div className="bg-white rounded-lg p-6 shadow-sm">
          <h3 className="text-xl font-bold text-gray-800 mb-4">Your Achievements:</h3>
          <ul className="space-y-2">
            {reward.achievements.map((achievement, index) => (
              <li key={index} className="flex items-center justify-center gap-2">
                <span className="text-green-500">✓</span>
                <span className="text-gray-700">{achievement}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="bg-blue-50 rounded-lg p-6 mb-6">
        <h3 className="text-lg font-bold text-blue-800 mb-2">💡 Pro Tip</h3>
        <p className="text-blue-700">{reward.tip}</p>
      </div>

      {level < 5 && (
        <div className="bg-green-50 rounded-lg p-6 mb-6">
          <h3 className="text-lg font-bold text-green-800 mb-2">🚀 What's Next?</h3>
          <p className="text-green-700">
            Ready for Level {level + 1}? New challenges and knowledge await!
          </p>
        </div>
      )}

      {level === 5 && (
        <div className="bg-purple-50 rounded-lg p-6 mb-6">
          <h3 className="text-lg font-bold text-purple-800 mb-2">🎉 Journey Complete!</h3>
          <p className="text-purple-700">
            You've completed all levels! You're now ready to be an environmental leader in your community.
          </p>
        </div>
      )}

      <button
        onClick={onComplete}
        className="px-8 py-4 bg-green-600 text-white rounded-lg font-bold text-lg hover:bg-green-700 transition-colors shadow-lg"
      >
        {level < 5 ? 'Continue to Next Level' : 'Celebrate Achievement'}
      </button>
    </div>
  );
}
