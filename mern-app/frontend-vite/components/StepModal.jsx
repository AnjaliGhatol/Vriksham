import React, { useState } from "react";
import { SoalaCharacter } from "./SoalaCharacter";
import { LearnStep } from "./steps/LearnStep";
import { QuizStep } from "./steps/QuizStep";
import { ActionStep } from "./steps/ActionStep";
import { RewardStep } from "./steps/RewardStep";

const STEP_NAMES = ["Learn", "Quiz", "Action", "Reward"];

export function StepModal({ level, step, onClose, onNextStep }) {
  const [isCompleting, setIsCompleting] = useState(false);

  const handleStepComplete = (score) => {
    setIsCompleting(true);
    setTimeout(() => {
      if (step < 4) {
        onNextStep(step + 1);
      } else {
        onClose();
      }
      setIsCompleting(false);
    }, 1500);
  };

  const renderStepContent = () => {
    switch (step) {
      case 1:
        return <LearnStep level={level} onComplete={() => handleStepComplete()} />;
      case 2:
        return <QuizStep level={level} onComplete={() => handleStepComplete()} />;
      case 3:
        return <ActionStep level={level} onComplete={() => handleStepComplete()} />;
      case 4:
        return <RewardStep level={level} onComplete={() => handleStepComplete()} />;
      default:
        return null;
    }
  };

  if (isCompleting) {
    return (
      <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
        <div className="bg-gradient-to-br from-green-100 to-blue-100 rounded-xl p-10 text-center shadow-2xl border-4 border-green-400">
          <SoalaCharacter mood="celebrating" size="large" />
          <h2 className="text-3xl font-extrabold text-green-700 mt-4 animate-pulse">
            Great Job!
          </h2>
          <p className="text-gray-700 mt-2 text-lg">
            Step completed successfully!
          </p>
          <div className="animate-spin rounded-full h-10 w-10 border-b-4 border-green-600 mx-auto mt-6"></div>
        </div>
      </div>
    );
  }

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-gradient-to-br from-blue-50 to-purple-50 rounded-2xl max-w-5xl w-full max-h-[90vh] overflow-y-auto shadow-2xl border-4 border-blue-400 relative">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-blue-200">
          <div className="flex items-center gap-4">
            <SoalaCharacter
              mood="encouraging"
              size="medium"
              message={`Level ${level} - ${STEP_NAMES[step - 1]}`}
            />
            <h2 className="text-2xl font-bold text-gray-800">
              Level {level}: {STEP_NAMES[step - 1]}
            </h2>
          </div>
          <button
            onClick={onClose}
            className="text-gray-500 hover:text-gray-700 text-3xl font-bold"
          >
            ×
          </button>
        </div>

        {/* Step Map */}
        <div className="flex justify-center items-center mt-6 mb-4 space-x-8">
          {[1, 2, 3, 4].map((s, idx) => (
            <div key={s} className="flex items-center space-x-4">
              <div
                className={`w-12 h-12 rounded-full flex items-center justify-center text-xl font-bold transition-all duration-500
                  ${
                    s < step
                      ? "bg-green-500 text-white animate-pulse shadow-lg"
                      : s === step
                      ? "bg-blue-500 text-white animate-bounce shadow-2xl"
                      : "bg-gray-300 text-gray-600"
                  }`}
              >
                {s}
              </div>
              {idx < 3 && (
                <div
                  className={`w-12 h-1 ${
                    s < step ? "bg-green-500" : "bg-gray-300"
                  } transition-all duration-500`}
                />
              )}
            </div>
          ))}
        </div>

        {/* Content */}
        <div className="p-6">{renderStepContent()}</div>
      </div>
    </div>
  );
}
