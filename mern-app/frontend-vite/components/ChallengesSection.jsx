import React, { useState, useEffect } from "react";

export function ChallengesSection() {
  const [challenges, setChallenges] = useState([]);

  // Simulate fetching challenges from backend
  useEffect(() => {
    const dummyChallenges = [
      {
        _id: 1,
        title: "Plastic-Free Week",
        description: "Avoid using single-use plastics for a week.",
        type: "individual",
        participants: 34,
        points: 50,
        endDate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000), // 7 days from now
        userParticipation: null
      },
      {
        _id: 2,
        title: "School Garden Project",
        description: "Create a sustainable garden in your school.",
        type: "school",
        participants: 12,
        points: 100,
        endDate: new Date(Date.now() + 14 * 24 * 60 * 60 * 1000),
        userParticipation: { progress: 40, completed: false }
      },
      {
        _id: 3,
        title: "Community Clean-Up",
        description: "Participate in a local park or beach clean-up event.",
        type: "community",
        participants: 50,
        points: 150,
        endDate: new Date(Date.now() + 10 * 24 * 60 * 60 * 1000),
        userParticipation: { progress: 100, completed: true }
      }
    ];

    setTimeout(() => setChallenges(dummyChallenges), 500); // simulate loading delay
  }, []);

  const handleJoinChallenge = (challengeId) => {
    alert(`Joined challenge with ID: ${challengeId}`);
    setChallenges(prev =>
      prev.map(c =>
        c._id === challengeId
          ? { ...c, userParticipation: { progress: 0, completed: false } }
          : c
      )
    );
  };

  const getChallengeTypeColor = (type) => {
    switch (type) {
      case "individual": return "bg-blue-500";
      case "school": return "bg-green-500";
      case "community": return "bg-purple-500";
      default: return "bg-gray-500";
    }
  };

  const getChallengeTypeIcon = (type) => {
    switch (type) {
      case "individual": return "👤";
      case "school": return "🏫";
      case "community": return "🌍";
      default: return "🏆";
    }
  };

  return (
    <div>
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-3xl font-bold text-gray-800 mb-2">Live Challenges</h1>
          <p className="text-gray-600">Join challenges and compete with others to make a positive impact</p>
        </div>
        {(!challenges || challenges.length === 0) && (
          <button
            onClick={() => alert("Challenges loaded!")}
            className="bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded-lg"
          >
            Load Challenges
          </button>
        )}
      </div>

      {challenges && challenges.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {challenges.map((challenge) => (
            <div
              key={challenge._id}
              className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow"
            >
              <div className={`h-32 ${getChallengeTypeColor(challenge.type)} flex items-center justify-center`}>
                <span className="text-4xl">{getChallengeTypeIcon(challenge.type)}</span>
              </div>

              <div className="p-6">
                <div className="flex items-center justify-between mb-2">
                  <h3 className="text-xl font-semibold text-gray-800">{challenge.title}</h3>
                  <span className={`px-2 py-1 rounded-full text-xs font-medium text-white ${getChallengeTypeColor(challenge.type)}`}>
                    {challenge.type}
                  </span>
                </div>

                <p className="text-gray-600 mb-4">{challenge.description}</p>

                <div className="space-y-2 mb-4">
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-500">Participants:</span>
                    <span className="font-medium">{challenge.participants}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-500">Reward:</span>
                    <span className="font-medium text-green-600">{challenge.points} pts</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-500">Ends:</span>
                    <span className="font-medium">{challenge.endDate.toLocaleDateString()}</span>
                  </div>
                </div>

                {challenge.userParticipation ? (
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm text-gray-600">
                      <span>Progress</span>
                      <span>{challenge.userParticipation.progress}%</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div
                        className="bg-green-500 h-2 rounded-full"
                        style={{ width: `${challenge.userParticipation.progress}%` }}
                      ></div>
                    </div>
                    {challenge.userParticipation.completed && (
                      <div className="text-green-600 font-semibold text-sm text-center">
                        ✅ Completed!
                      </div>
                    )}
                  </div>
                ) : (
                  <button
                    onClick={() => handleJoinChallenge(challenge._id)}
                    className="w-full bg-green-500 hover:bg-green-600 text-white py-2 rounded-lg font-semibold transition-colors"
                  >
                    Join Challenge
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="text-center py-12">
          <div className="text-6xl mb-4">🏆</div>
          <h3 className="text-xl font-semibold text-gray-700 mb-2">No challenges available</h3>
          <p className="text-gray-500">Click "Load Challenges" to see available challenges!</p>
        </div>
      )}

      {/* Challenge Categories */}
      <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-gradient-to-br from-blue-400 to-blue-600 rounded-xl p-6 text-white">
          <div className="text-3xl mb-3">👤</div>
          <h3 className="text-lg font-semibold mb-2">Individual Challenges</h3>
          <p className="text-blue-100 text-sm">
            Personal goals to reduce your environmental impact and build sustainable habits.
          </p>
        </div>

        <div className="bg-gradient-to-br from-green-400 to-green-600 rounded-xl p-6 text-white">
          <div className="text-3xl mb-3">🏫</div>
          <h3 className="text-lg font-semibold mb-2">School Challenges</h3>
          <p className="text-green-100 text-sm">
            Collaborate with classmates to implement eco-friendly initiatives in your school.
          </p>
        </div>

        <div className="bg-gradient-to-br from-purple-400 to-purple-600 rounded-xl p-6 text-white">
          <div className="text-3xl mb-3">🌍</div>
          <h3 className="text-lg font-semibold mb-2">Community Challenges</h3>
          <p className="text-purple-100 text-sm">
            Join local environmental initiatives and make a difference in your community.
          </p>
        </div>
      </div>
    </div>
  );
}
