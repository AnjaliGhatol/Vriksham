import React, { useState } from "react";
import { SoalaCharacter } from "../SoalaCharacter";

const QUIZ_DATA = {
  1: {
    title: "Waste Basics Quiz",
    questions: [
      {
        id: "q1",
        question: "What happens to waste that isn't properly managed?",
        options: [
          "It disappears naturally",
          "It can pollute air, water, and soil",
          "It becomes useful automatically",
          "Nothing happens"
        ],
        correct: 1
      },
      {
        id: "q2",
        question: "Which of these is considered organic waste?",
        options: [
          "Plastic bottles",
          "Banana peels",
          "Glass jars",
          "Metal cans"
        ],
        correct: 1
      },
      {
        id: "q3",
        question: "Why is waste management important?",
        options: [
          "To keep our environment clean",
          "To protect wildlife",
          "To prevent pollution",
          "All of the above"
        ],
        correct: 3
      }
    ]
  },
  2: {
    title: "Sorting & Categories Quiz",
    questions: [
      {
        id: "q1",
        question: "What color bin is typically used for recyclables?",
        options: ["Red", "Blue", "Green", "Black"],
        correct: 1
      },
      {
        id: "q2",
        question: "Where should you put food scraps?",
        options: [
          "Blue recycling bin",
          "Green organic bin",
          "Red hazardous bin",
          "Black general bin"
        ],
        correct: 1
      },
      {
        id: "q3",
        question: "Which item should go in the hazardous waste bin?",
        options: ["Apple core", "Newspaper", "Old battery", "Plastic bottle"],
        correct: 2
      }
    ]
  },
  3: {
    title: "Reduce & Reuse Quiz",
    questions: [
      {
        id: "q1",
        question: "What's the first step in the 3 R's hierarchy?",
        options: ["Recycle", "Reuse", "Reduce", "Replace"],
        correct: 2
      },
      {
        id: "q2",
        question: "How can you reuse a glass jar?",
        options: [
          "Throw it away",
          "Use it for storage",
          "Break it into pieces",
          "Bury it in the garden"
        ],
        correct: 1
      },
      {
        id: "q3",
        question: "Which shopping habit reduces waste?",
        options: [
          "Buying individually wrapped items",
          "Using disposable bags",
          "Bringing reusable bags",
          "Buying more than needed"
        ],
        correct: 2
      }
    ]
  },
  4: {
    title: "Composting Quiz",
    questions: [
      {
        id: "q1",
        question: "What is compost?",
        options: [
          "Garbage that smells bad",
          "Nutrient-rich soil amendment",
          "Plastic waste",
          "Toxic material"
        ],
        correct: 1
      },
      {
        id: "q2",
        question: "Which item CAN be composted?",
        options: ["Meat scraps", "Vegetable peels", "Plastic bags", "Glass bottles"],
        correct: 1
      },
      {
        id: "q3",
        question: "What do microorganisms need for composting?",
        options: [
          "Only water",
          "Only air",
          "Carbon, nitrogen, air, and moisture",
          "Only heat"
        ],
        correct: 2
      }
    ]
  },
  5: {
    title: "Eco Champion Quiz",
    questions: [
      {
        id: "q1",
        question: "What is a circular economy?",
        options: [
          "An economy that goes in circles",
          "A system where waste becomes input for other processes",
          "A type of currency",
          "A business model"
        ],
        correct: 1
      },
      {
        id: "q2",
        question: "How can you be a community leader in waste management?",
        options: [
          "Keep knowledge to yourself",
          "Organize cleanups and educate others",
          "Create more waste",
          "Ignore environmental issues"
        ],
        correct: 1
      },
      {
        id: "q3",
        question: "What's an example of waste-to-energy technology?",
        options: [
          "Throwing waste in landfills",
          "Burning waste to generate electricity",
          "Burying waste underground",
          "Mixing all waste together"
        ],
        correct: 1
      }
    ]
  }
};

export function QuizStep({ level, onComplete }) {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState([]);
  const [showResults, setShowResults] = useState(false);

  const quizData = QUIZ_DATA[level];
  const question = quizData.questions[currentQuestion];

  const handleAnswerSelect = (answerIndex) => {
    const newAnswers = [...selectedAnswers];
    newAnswers[currentQuestion] = answerIndex;
    setSelectedAnswers(newAnswers);
  };

  const handleNext = () => {
    if (currentQuestion < quizData.questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
    } else {
      showQuizResults();
    }
  };

  const showQuizResults = () => {
    setShowResults(true);
    const correctAnswersCount = selectedAnswers.filter(
      (answer, index) => answer === quizData.questions[index].correct
    ).length;
    const score = Math.round((correctAnswersCount / quizData.questions.length) * 100);

    setTimeout(() => {
      onComplete(score);
    }, 2000);
  };

  if (showResults) {
    const correctAnswersCount = selectedAnswers.filter(
      (answer, index) => answer === quizData.questions[index].correct
    ).length;
    const score = Math.round((correctAnswersCount / quizData.questions.length) * 100);

    return (
      <div className="text-center max-w-2xl mx-auto">
        <SoalaCharacter
          mood={score >= 70 ? "celebrating" : "encouraging"}
          size="large"
          message={score >= 70 ? "Excellent work!" : "Good effort! Keep learning!"}
        />

        <div className="bg-gradient-to-br from-green-50 to-blue-50 rounded-lg p-8 mt-6">
          <h2 className="text-3xl font-bold text-gray-800 mb-4">Quiz Complete!</h2>
          <div className="text-6xl font-bold text-green-600 mb-4">{score}%</div>
          <p className="text-lg text-gray-700 mb-4">
            You got {correctAnswersCount} out of {quizData.questions.length} questions correct!
          </p>

          <div className="bg-white rounded-lg p-4 mt-4">
            <h3 className="font-bold text-gray-800 mb-2">Your Answers:</h3>
            {quizData.questions.map((q, index) => (
              <div key={q.id} className="text-left mb-2 p-2 rounded">
                <p className="font-medium">{q.question}</p>
                <p
                  className={`text-sm ${
                    selectedAnswers[index] === q.correct ? "text-green-600" : "text-red-600"
                  }`}
                >
                  Your answer: {q.options[selectedAnswers[index]] || "Not answered"}
                  {selectedAnswers[index] !== q.correct && (
                    <span className="block text-green-600">
                      Correct: {q.options[q.correct]}
                    </span>
                  )}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto">
      <div className="text-center mb-8">
        <h2 className="text-3xl font-bold text-gray-800 mb-2">{quizData.title}</h2>
        <div className="flex justify-center gap-2">
          {quizData.questions.map((_, index) => (
            <div
              key={index}
              className={`w-3 h-3 rounded-full ${
                index === currentQuestion
                  ? "bg-blue-500"
                  : selectedAnswers[index] !== undefined
                  ? "bg-green-500"
                  : "bg-gray-300"
              }`}
            />
          ))}
        </div>
        <p className="text-gray-600 mt-2">
          Question {currentQuestion + 1} of {quizData.questions.length}
        </p>
      </div>

      <div className="bg-gradient-to-br from-blue-50 to-purple-50 rounded-lg p-8 mb-6">
        <h3 className="text-xl font-bold text-gray-800 mb-6">{question.question}</h3>

        <div className="space-y-3">
          {question.options.map((option, index) => (
            <button
              key={index}
              onClick={() => handleAnswerSelect(index)}
              className={`w-full p-4 text-left rounded-lg border-2 transition-all ${
                selectedAnswers[currentQuestion] === index
                  ? "border-blue-500 bg-blue-100"
                  : "border-gray-200 bg-white hover:border-blue-300"
              }`}
            >
              <span className="font-medium text-gray-800">{option}</span>
            </button>
          ))}
        </div>
      </div>

      <div className="flex items-center justify-between">
        <button
          onClick={() => setCurrentQuestion(Math.max(0, currentQuestion - 1))}
          disabled={currentQuestion === 0}
          className="px-6 py-3 bg-gray-200 text-gray-700 rounded-lg font-semibold disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-300 transition-colors"
        >
          Previous
        </button>

        <SoalaCharacter mood="thinking" size="medium" message="Take your time to think!" />

        <button
          onClick={handleNext}
          disabled={selectedAnswers[currentQuestion] === undefined}
          className="px-6 py-3 bg-blue-600 text-white rounded-lg font-semibold disabled:opacity-50 disabled:cursor-not-allowed hover:bg-blue-700 transition-colors"
        >
          {currentQuestion === quizData.questions.length - 1 ? "Finish Quiz" : "Next"}
        </button>
      </div>
    </div>
  );
}
