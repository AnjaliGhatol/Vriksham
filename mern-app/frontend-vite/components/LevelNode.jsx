import React from "react";

export function LevelNode({ level, progress, onClick }) {
  // Determine node state
  const isCompleted = progress.completedLevels.includes(level.id);
  const isCurrent = progress.currentLevel === level.id;
  const isLocked = level.id > progress.currentLevel;

  const completedStepsInLevel = progress.completedSteps.filter(
    (step) => step.level === level.id
  ).length;

  // Node styles based on state
  const getNodeStyle = () => {
    if (isCompleted) return `${level.color} text-white shadow-lg scale-110`;
    if (isCurrent) return `${level.color} text-white shadow-lg animate-pulse`;
    if (isLocked) return "bg-gray-300 text-gray-500";
    return `${level.color} text-white opacity-80`;
  };

  return (
    <div
      className="absolute transform -translate-x-1/2 -translate-y-1/2 cursor-pointer"
      style={{ left: `${level.position.x}%`, top: `${level.position.y}%` }}
      onClick={!isLocked ? onClick : undefined}
    >
      {/* Node Circle */}
      <div
        className={`
          w-20 h-20 rounded-full flex items-center justify-center text-2xl
          transition-all duration-300 hover:scale-110
          ${getNodeStyle()}
          ${!isLocked ? "hover:shadow-2xl" : "cursor-not-allowed"}
        `}
      >
        {isLocked ? "🔒" : level.icon}
      </div>

      {/* Level Info */}
      <div className="mt-2 text-center max-w-32">
        <h3 className="font-bold text-sm text-gray-800">{level.title}</h3>
        <p className="text-xs text-gray-600 mt-1">{level.description}</p>

        {/* Steps Progress */}
        {!isLocked && (
          <div className="mt-2">
            <div className="flex justify-center gap-1">
              {[1, 2, 3, 4].map((step) => (
                <div
                  key={step}
                  className={`w-2 h-2 rounded-full transition-all ${
                    completedStepsInLevel >= step
                      ? "bg-green-500"
                      : progress.currentLevel === level.id &&
                        progress.currentStep === step
                      ? "bg-yellow-500 animate-pulse"
                      : "bg-gray-300"
                  }`}
                />
              ))}
            </div>
            <div className="text-xs text-gray-500 mt-1">
              {completedStepsInLevel}/4 steps
            </div>
          </div>
        )}
      </div>

      {/* Completion Badge */}
      {isCompleted && (
        <div className="absolute -top-2 -right-2 w-6 h-6 bg-yellow-400 rounded-full flex items-center justify-center text-xs shadow-lg animate-bounce">
          ⭐
        </div>
      )}
    </div>
  );
}
