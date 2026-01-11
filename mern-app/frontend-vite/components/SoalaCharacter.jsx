import React from "react";

export function SoalaCharacter({ mood, size, message }) {
  const getSizeClass = () => {
    switch (size) {
      case "small":
        return "text-2xl";
      case "medium":
        return "text-4xl";
      case "large":
        return "text-6xl";
      default:
        return "text-4xl";
    }
  };

  const getMoodEmoji = () => {
    switch (mood) {
      case "happy":
        return "🦌";
      case "excited":
        return "🦌✨";
      case "thinking":
        return "🦌💭";
      case "encouraging":
        return "🦌👍";
      case "celebrating":
        return "🦌🎉";
      default:
        return "🦌";
    }
  };

  const getAnimation = () => {
    switch (mood) {
      case "excited":
        return "animate-bounce";
      case "celebrating":
        return "animate-pulse";
      default:
        return "";
    }
  };

  return (
    <div className="flex items-center gap-3">
      <div className={`${getSizeClass()} ${getAnimation()}`}>
        {getMoodEmoji()}
      </div>
      {message && (
        <div className="bg-white border-2 border-green-200 rounded-lg p-3 shadow-sm relative">
          <div className="absolute left-0 top-1/2 transform -translate-x-1 -translate-y-1/2 w-0 h-0 border-t-4 border-b-4 border-r-4 border-transparent border-r-white"></div>
          <p className="text-sm text-gray-700 font-medium">{message}</p>
        </div>
      )}
    </div>
  );
}
