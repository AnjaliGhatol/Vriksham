import React, { useState } from "react";
import toast, { Toaster } from "react-hot-toast";
import kakazImage from './kakaz.png';
const CHARACTER_MESSAGES = {
  welcome:
    "Hi there! I'm Kakapos, your environmental learning companion! 🌱 Let's get you set up for an amazing learning journey!",
  userType: "First, are you a student or representing an institute?",
  institute: "What's the name of your institute?",
  modules: "Great! Which environmental topics interest you the most?",
  ageGroup: "What's your education level?",
  complete:
    "Perfect! You're all set up. Let's start your eco-learning adventure! 🚀",
};

const MODULES = [
  "Waste Management",
  "Water Conservation",
  "Climate Change",
  "Renewable Energy",
  "Biodiversity",
  "Sustainable Living",
];

export function OnboardingFlow({ onComplete }) {
  const [step, setStep] = useState(0);
  const [formData, setFormData] = useState({
    userType: "",
    instituteName: "",
    favoriteModules: [],
    ageGroup: "",
  });

  const handleNext = () => {
    if (step < 4) setStep(step + 1);
  };

  const handleComplete = () => {
    console.log("Profile created successfully:", formData);
    toast.success("Profile created successfully! 🎉", {
      duration: 2000,
      position: "top-center",
    });
    setTimeout(() => {
      if (onComplete) onComplete();
    }, 2100); // wait for toast to disappear
  };

  const toggleModule = (module) => {
    setFormData((prev) => ({
      ...prev,
      favoriteModules: prev.favoriteModules.includes(module)
        ? prev.favoriteModules.filter((m) => m !== module)
        : [...prev.favoriteModules, module],
    }));
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <Toaster /> {/* react-hot-toast container */}
      <div className="max-w-2xl w-full">
        {/* Character */}
        <div className="text-center mb-8">
          <div className="text-center mb-4 animate-bounce">
  <img src={kakazImage} alt="" className="w-54 h-54 inline-block" />
</div>

          <div className="bg-white rounded-2xl p-6 shadow-lg border-2 border-green-200 relative">
            <div className="absolute -top-3 left-1/2 transform -translate-x-1/2 w-6 h-6 bg-white border-l-2 border-t-2 border-green-200 rotate-45"></div>
            <p className="text-lg text-gray-700">
              {step === 0 && CHARACTER_MESSAGES.welcome}
              {step === 1 && CHARACTER_MESSAGES.userType}
              {step === 2 &&
                formData.userType === "institute" &&
                CHARACTER_MESSAGES.institute}
              {(step === 2 && formData.userType === "student") ||
                (step === 3 && CHARACTER_MESSAGES.modules)}
              {((step === 3 && formData.userType === "institute") ||
                step === 4) &&
                CHARACTER_MESSAGES.ageGroup}
            </p>
          </div>
        </div>

        {/* Form Steps */}
        <div className="bg-white rounded-xl p-8 shadow-lg">
          {/* Step 0 */}
          {step === 0 && (
            <div className="text-center">
              <button
                type="button"
                onClick={handleNext}
                className="bg-green-500 hover:bg-green-600 text-white px-8 py-3 rounded-lg font-semibold text-lg transition-colors"
              >
                Let's Start! 🚀
              </button>
            </div>
          )}

          {/* Step 1: user type */}
          {step === 1 && (
            <div className="space-y-4">
              <h3 className="text-xl font-semibold text-center mb-6">
                Choose your role:
              </h3>
              <div className="grid grid-cols-2 gap-4">
                <button
                  type="button"
                  onClick={() => {
                    setFormData((prev) => ({ ...prev, userType: "student" }));
                    handleNext();
                  }}
                  className="p-6 border-2 border-gray-200 rounded-lg hover:border-green-500 hover:bg-green-50 transition-colors text-center"
                >
                  <div className="text-4xl mb-2">🎓</div>
                  <div className="font-semibold">Student</div>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setFormData((prev) => ({ ...prev, userType: "institute" }));
                    handleNext();
                  }}
                  className="p-6 border-2 border-gray-200 rounded-lg hover:border-green-500 hover:bg-green-50 transition-colors text-center"
                >
                  <div className="text-4xl mb-2">🏫</div>
                  <div className="font-semibold">Institute</div>
                </button>
              </div>
            </div>
          )}

          {/* Step 2: institute name */}
          {step === 2 && formData.userType === "institute" && (
            <div className="space-y-4">
              <h3 className="text-xl font-semibold text-center mb-6">
                Institute Name:
              </h3>
              <input
                type="text"
                value={formData.instituteName}
                onChange={(e) =>
                  setFormData((prev) => ({ ...prev, instituteName: e.target.value }))
                }
                placeholder="Enter your institute name"
                className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-green-500 focus:outline-none"
              />
              <button
                type="button"
                onClick={handleNext}
                disabled={!formData.instituteName.trim()}
                className="w-full bg-green-500 hover:bg-green-600 disabled:bg-gray-300 text-white py-3 rounded-lg font-semibold transition-colors"
              >
                Continue
              </button>
            </div>
          )}

          {/* Step 2/3: modules */}
          {((step === 2 && formData.userType === "student") || step === 3) && (
            <div className="space-y-4">
              <h3 className="text-xl font-semibold text-center mb-6">
                Select your favorite topics:
              </h3>
              <div className="grid grid-cols-2 gap-3">
                {MODULES.map((module) => (
                  <button
                    key={module}
                    type="button"
                    onClick={() => toggleModule(module)}
                    className={`p-4 border-2 rounded-lg transition-colors ${
                      formData.favoriteModules.includes(module)
                        ? "border-green-500 bg-green-50 text-green-700"
                        : "border-gray-200 hover:border-green-300"
                    }`}
                  >
                    {module}
                  </button>
                ))}
              </div>
              <button
                type="button"
                onClick={handleNext}
                disabled={formData.favoriteModules.length === 0}
                className="w-full bg-green-500 hover:bg-green-600 disabled:bg-gray-300 text-white py-3 rounded-lg font-semibold transition-colors"
              >
                Continue
              </button>
            </div>
          )}

          {/* Step 3/4: age group */}
          {((step === 3 && formData.userType === "institute") || step === 4) && (
            <div className="space-y-4">
              <h3 className="text-xl font-semibold text-center mb-6">
                Education Level:
              </h3>
              <div className="grid grid-cols-2 gap-4">
                {[
                  { value: "primary", label: "Primary (K-5)", icon: "🧒" },
                  { value: "secondary", label: "Secondary (6-8)", icon: "👦" },
                  { value: "middle", label: "Middle (9-10)", icon: "👨‍🎓" },
                  { value: "higher", label: "Higher (11+)", icon: "🎓" },
                ].map((level) => (
                  <button
                    key={level.value}
                    type="button"
                    onClick={() => {
                      setFormData((prev) => ({ ...prev, ageGroup: level.value }));
                      handleComplete();
                    }}
                    className="p-4 border-2 border-gray-200 rounded-lg hover:border-green-500 hover:bg-green-50 transition-colors text-center"
                  >
                    <div className="text-3xl mb-2">{level.icon}</div>
                    <div className="font-semibold">{level.label}</div>
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
