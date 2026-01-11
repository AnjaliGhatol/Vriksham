import React, { useState, useEffect } from "react";

export function ProfileSection() {
  // Dummy data to simulate backend response
  const [currentUser, setCurrentUser] = useState(null);

  useEffect(() => {
    // Simulate fetching data
    const dummyUser = {
      name: "Samiksha Kharat",
      email: "samiksha@example.com",
      profile: {
        userType: "student",
        ageGroup: "secondary",
        instituteName: "Greenfield College",
        favoriteModules: ["Waste Management", "Water Management", "Climate Change"],
        badges: ["Recycling Champion", "Water Saver"],
        level: 5,
        totalPoints: 230,
        carbonFootprint: 120.5
      }
    };

    setTimeout(() => setCurrentUser(dummyUser), 500); // simulate loading delay
  }, []);

  if (!currentUser?.profile) {
    return <div className="text-gray-600">Loading...</div>;
  }

  const { profile } = currentUser;

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-800 mb-2">Profile</h1>
        <p className="text-gray-600">Track your progress and achievements</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Profile Info */}
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-white rounded-xl shadow-lg p-6">
            <h2 className="text-xl font-semibold text-gray-800 mb-4">Profile Information</h2>
            <div className="space-y-4">
              <div className="flex items-center gap-4">
                <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center text-2xl">
                  🌱
                </div>
                <div>
                  <h3 className="text-lg font-semibold">{currentUser.name}</h3>
                  <p className="text-gray-600">{currentUser.email}</p>
                  <p className="text-sm text-gray-500">
                    {profile.userType === "student" ? "Student" : "Institute"} •{" "}
                    {profile.ageGroup.charAt(0).toUpperCase() + profile.ageGroup.slice(1)} Level
                  </p>
                </div>
              </div>

              {profile.instituteName && (
                <div>
                  <label className="text-sm font-medium text-gray-600">Institute</label>
                  <p className="text-gray-800">{profile.instituteName}</p>
                </div>
              )}

              <div>
                <label className="text-sm font-medium text-gray-600">Favorite Modules</label>
                <div className="flex flex-wrap gap-2 mt-1">
                  {profile.favoriteModules.map((module, index) => (
                    <span
                      key={index}
                      className="px-3 py-1 bg-green-100 text-green-700 rounded-full text-sm"
                    >
                      {module}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Achievements */}
          <div className="bg-white rounded-xl shadow-lg p-6">
            <h2 className="text-xl font-semibold text-gray-800 mb-4">Achievements</h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {profile.badges.length > 0 ? (
                profile.badges.map((badge, index) => (
                  <div key={index} className="text-center p-4 bg-yellow-50 rounded-lg">
                    <div className="text-3xl mb-2">🏆</div>
                    <p className="text-sm font-medium text-gray-700">{badge}</p>
                  </div>
                ))
              ) : (
                <div className="col-span-full text-center py-8 text-gray-500">
                  <div className="text-4xl mb-2">🎯</div>
                  <p>Complete modules to earn achievements!</p>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Stats Sidebar */}
        <div className="space-y-6">
          <div className="bg-white rounded-xl shadow-lg p-6">
            <h2 className="text-xl font-semibold text-gray-800 mb-4">Stats</h2>
            <div className="space-y-4">
              <div className="text-center p-4 bg-green-50 rounded-lg">
                <div className="text-2xl font-bold text-green-600">{profile.level}</div>
                <p className="text-sm text-gray-600">Current Level</p>
              </div>

              <div className="text-center p-4 bg-blue-50 rounded-lg">
                <div className="text-2xl font-bold text-blue-600">{profile.totalPoints}</div>
                <p className="text-sm text-gray-600">Total Points</p>
              </div>

              <div className="text-center p-4 bg-orange-50 rounded-lg">
                <div className="text-2xl font-bold text-orange-600">{profile.carbonFootprint.toFixed(1)}</div>
                <p className="text-sm text-gray-600">Carbon Footprint (kg CO₂)</p>
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-br from-green-400 to-blue-500 rounded-xl p-6 text-white">
            <h3 className="text-lg font-semibold mb-2">Next Level</h3>
            <p className="text-sm opacity-90 mb-4">
              {100 - (profile.totalPoints % 100)} points to level {profile.level + 1}
            </p>
            <div className="w-full bg-white/20 rounded-full h-2">
              <div
                className="bg-white h-2 rounded-full"
                style={{ width: `${profile.totalPoints % 100}%` }}
              ></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
