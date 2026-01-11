import React, { useState } from "react";
import { SoalaCharacter } from "../SoalaCharacter";

export function ActionStep({ level, onComplete }) {
  // Waste sorting game for levels 1-2
  const WasteSortingGame = ({ level, onComplete }) => {
    const [wasteItems] = useState([
      { id: 1, name: "Banana Peel", type: "organic", emoji: "🍌" },
      { id: 2, name: "Plastic Bottle", type: "recyclable", emoji: "🍼" },
      { id: 3, name: "Old Battery", type: "hazardous", emoji: "🔋" },
      { id: 4, name: "Newspaper", type: "recyclable", emoji: "📰" },
      { id: 5, name: "Apple Core", type: "organic", emoji: "🍎" },
      { id: 6, name: "Glass Jar", type: "recyclable", emoji: "🫙" },
      { id: 7, name: "Tissue Paper", type: "general", emoji: "🧻" },
      { id: 8, name: "Paint Can", type: "hazardous", emoji: "🎨" }
    ]);

    const [currentItem, setCurrentItem] = useState(0);
    const [score, setScore] = useState(0);
    const [feedback, setFeedback] = useState(null);
    const [gameComplete, setGameComplete] = useState(false);

    const bins = [
      { type: "organic", name: "Organic", color: "bg-green-500", emoji: "🌱" },
      { type: "recyclable", name: "Recyclable", color: "bg-blue-500", emoji: "♻️" },
      { type: "hazardous", name: "Hazardous", color: "bg-red-500", emoji: "⚠️" },
      { type: "general", name: "General", color: "bg-gray-500", emoji: "🗑️" }
    ];

    const handleSort = (binType) => {
      const item = wasteItems[currentItem];
      const isCorrect = item.type === binType;

      if (isCorrect) {
        setScore(score + 1);
        setFeedback("Correct! Great sorting!");
      } else {
        setFeedback(`Oops! ${item.name} should go in the ${item.type} bin.`);
      }

      setTimeout(() => {
        if (currentItem < wasteItems.length - 1) {
          setCurrentItem(currentItem + 1);
          setFeedback(null);
        } else {
          setGameComplete(true);
          const finalScore = Math.round((score / wasteItems.length) * 100);
          setTimeout(() => onComplete(finalScore), 1000);
        }
      }, 1500);
    };

    if (gameComplete) {
      const finalScore = Math.round((score / wasteItems.length) * 100);
      return (
        <div className="text-center max-w-2xl mx-auto">
          <SoalaCharacter
            mood="celebrating"
            size="large"
            message={`Amazing! You sorted ${score}/${wasteItems.length} items correctly!`}
          />
          <div className="bg-gradient-to-br from-green-50 to-blue-50 rounded-lg p-8 mt-6">
            <h2 className="text-3xl font-bold text-gray-800 mb-4">Sorting Complete!</h2>
            <div className="text-6xl font-bold text-green-600 mb-4">{finalScore}%</div>
            <p className="text-lg text-gray-700">You're becoming a waste sorting expert!</p>
          </div>
        </div>
      );
    }

    const item = wasteItems[currentItem];

    return (
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-8">
          <h2 className="text-3xl font-bold text-gray-800 mb-2">Waste Sorting Challenge</h2>
          <p className="text-gray-600">Sort the waste items into the correct bins!</p>
          <div className="mt-4">
            <div className="bg-gray-200 rounded-full h-3 w-full max-w-md mx-auto">
              <div
                className="bg-green-500 h-3 rounded-full transition-all duration-300"
                style={{ width: `${((currentItem + 1) / wasteItems.length) * 100}%` }}
              />
            </div>
            <p className="text-sm text-gray-500 mt-2">
              Item {currentItem + 1} of {wasteItems.length} • Score: {score}
            </p>
          </div>
        </div>

        {/* Current Item */}
        <div className="text-center mb-8">
          <div className="bg-white rounded-lg shadow-lg p-8 inline-block">
            <div className="text-8xl mb-4">{item.emoji}</div>
            <h3 className="text-2xl font-bold text-gray-800">{item.name}</h3>
            <p className="text-gray-600 mt-2">Where should this go?</p>
          </div>
        </div>

        {/* Bins */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
          {bins.map((bin) => (
            <button
              key={bin.type}
              onClick={() => handleSort(bin.type)}
              className={`${bin.color} text-white rounded-lg p-6 hover:opacity-90 transition-all transform hover:scale-105`}
            >
              <div className="text-4xl mb-2">{bin.emoji}</div>
              <div className="font-bold">{bin.name}</div>
            </button>
          ))}
        </div>

        {/* Feedback */}
        {feedback && (
          <div className="text-center">
            <div
              className={`inline-block px-6 py-3 rounded-lg font-semibold ${
                feedback.includes("Correct") ? "bg-green-100 text-green-800" : "bg-red-100 text-red-800"
              }`}
            >
              {feedback}
            </div>
          </div>
        )}
      </div>
    );
  };

  // Eco-challenge simulator for levels 3-5
  const EcoChallengeSimulator = ({ level, onComplete }) => {
    const [currentChallenge, setCurrentChallenge] = useState(0);
    const [score, setScore] = useState(0);
    const [gameComplete, setGameComplete] = useState(false);

    const challenges = {
      3: [
        {
          scenario: "You're going grocery shopping. How can you reduce waste?",
          options: [
            { text: "Bring reusable bags", points: 3 },
            { text: "Use store plastic bags", points: 1 },
            { text: "Buy items with less packaging", points: 3 },
            { text: "Buy individually wrapped items", points: 0 }
          ]
        },
        {
          scenario: "Your old t-shirt has a small hole. What's the best option?",
          options: [
            { text: "Throw it away", points: 0 },
            { text: "Repair it", points: 3 },
            { text: "Use it as a cleaning rag", points: 2 },
            { text: "Donate it as-is", points: 1 }
          ]
        }
      ],
      4: [
        {
          scenario: "You have vegetable scraps from cooking. What should you do?",
          options: [
            { text: "Throw in regular trash", points: 0 },
            { text: "Start a compost bin", points: 3 },
            { text: "Feed to pets", points: 1 },
            { text: "Flush down the drain", points: 0 }
          ]
        },
        {
          scenario: "Your compost pile smells bad. What's likely wrong?",
          options: [
            { text: "Too much water", points: 2 },
            { text: "Not enough air", points: 3 },
            { text: "Wrong materials", points: 2 },
            { text: "Nothing, it's normal", points: 0 }
          ]
        }
      ],
      5: [
        {
          scenario: "Your community wants to reduce waste. What's the most impactful action?",
          options: [
            { text: "Individual recycling", points: 1 },
            { text: "Organize a cleanup event", points: 2 },
            { text: "Start a community composting program", points: 3 },
            { text: "Put up awareness posters", points: 1 }
          ]
        },
        {
          scenario: "A local business wants to reduce packaging waste. Your advice?",
          options: [
            { text: "Switch to biodegradable packaging", points: 2 },
            { text: "Eliminate unnecessary packaging", points: 3 },
            { text: "Use recycled materials", points: 2 },
            { text: "Make packaging smaller", points: 1 }
          ]
        }
      ]
    };

    const levelChallenges = challenges[level] || challenges[3];
    const challenge = levelChallenges[currentChallenge];

    const handleChoice = (option) => {
      const newScore = score + option.points;
      setScore(newScore);

      setTimeout(() => {
        if (currentChallenge < levelChallenges.length - 1) {
          setCurrentChallenge(currentChallenge + 1);
        } else {
          setGameComplete(true);
          const maxScore = levelChallenges.length * 3;
          const percentage = Math.round((newScore / maxScore) * 100);
          setTimeout(() => onComplete(percentage), 1000);
        }
      }, 2000);
    };

    if (gameComplete) {
      const maxScore = levelChallenges.length * 3;
      const percentage = Math.round((score / maxScore) * 100);

      return (
        <div className="text-center max-w-2xl mx-auto">
          <SoalaCharacter
            mood="celebrating"
            size="large"
            message={`Fantastic! You scored ${score}/${maxScore} points!`}
          />
          <div className="bg-gradient-to-br from-green-50 to-blue-50 rounded-lg p-8 mt-6">
            <h2 className="text-3xl font-bold text-gray-800 mb-4">Challenge Complete!</h2>
            <div className="text-6xl font-bold text-green-600 mb-4">{percentage}%</div>
            <p className="text-lg text-gray-700">You're making great eco-friendly decisions!</p>
          </div>
        </div>
      );
    }

    return (
      <div className="max-w-2xl mx-auto">
        <div className="text-center mb-8">
          <h2 className="text-3xl font-bold text-gray-800 mb-2">Eco Challenge</h2>
          <p className="text-gray-600">Make the best environmental choices!</p>
          <div className="mt-4">
            <div className="bg-gray-200 rounded-full h-3 w-full max-w-md mx-auto">
              <div
                className="bg-green-500 h-3 rounded-full transition-all duration-300"
                style={{ width: `${((currentChallenge + 1) / levelChallenges.length) * 100}%` }}
              />
            </div>
            <p className="text-sm text-gray-500 mt-2">
              Challenge {currentChallenge + 1} of {levelChallenges.length} • Score: {score}
            </p>
          </div>
        </div>

        <div className="bg-gradient-to-br from-green-50 to-blue-50 rounded-lg p-8 mb-6">
          <h3 className="text-xl font-bold text-gray-800 mb-6">{challenge.scenario}</h3>

          <div className="space-y-3">
            {challenge.options.map((option, index) => (
              <button
                key={index}
                onClick={() => handleChoice(option)}
                className="w-full p-4 text-left rounded-lg border-2 border-gray-200 bg-white hover:border-green-300 hover:bg-green-50 transition-all"
              >
                <span className="font-medium text-gray-800">{option.text}</span>
              </button>
            ))}
          </div>
        </div>

        <div className="text-center">
          <SoalaCharacter mood="thinking" size="medium" message="Think about the environmental impact!" />
        </div>
      </div>
    );
  };

  return level <= 2 ? <WasteSortingGame level={level} onComplete={onComplete} /> : <EcoChallengeSimulator level={level} onComplete={onComplete} />;
}
