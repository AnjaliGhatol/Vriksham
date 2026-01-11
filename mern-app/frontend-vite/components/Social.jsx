import React, { useState } from 'react';
import planting from './plant.jpg';
// Dummy data for social media posts
const postsData = [
  {
    id: 1,
    user: 'Alex_Treehugger',
    userImage: 'https://placehold.co/150x150/228B22/FFFFFF?text=AT',
    time: '2 hours ago',
    text: 'Planted this new oak tree in my backyard today! 🌱 Every small action counts. #GoGreen #TreePlanting',
    postImage: planting,
    likes: 124,
    comments: 15
  },
  {
    id: 2,
    user: 'EcoWarriorJen',
    userImage: 'https://placehold.co/150x150/008080/FFFFFF?text=EJ',
    time: '5 hours ago',
    text: 'Proud to say I correctly sorted my recycling and compost this week! It feels great knowing my waste is going to the right place. #WasteManagement #RecycleRight',
    postImage: 'https://placehold.co/600x400/4ECDC4/FFFFFF?text=Proper+Waste+Sorting',
    likes: 210,
    comments: 28
  },
  {
    id: 3,
    user: 'SolarSam',
    userImage: 'https://placehold.co/150x150/FFD700/000000?text=SS',
    time: '1 day ago',
    text: 'My new solar panels are officially up and running! ☀️ Excited to generate clean energy and reduce my carbon footprint. #SolarPower #RenewableEnergy',
    postImage: 'https://placehold.co/600x400/F4D35E/FFFFFF?text=New+Solar+Panels',
    likes: 450,
    comments: 55
  },
  {
    id: 4,
    user: 'GardenGnome',
    userImage: 'https://placehold.co/150x150/A0522D/FFFFFF?text=GG',
    time: '3 days ago',
    text: 'Harvested the first tomatoes from my compost-fed garden! 🍅 It proves that composting really is magic. #Composting #OrganicGardening',
    postImage: 'https://placehold.co/600x400/D81159/FFFFFF?text=Homegrown+Tomatoes',
    likes: 312,
    comments: 41
  }
];

// Main component for the social media page
export default function Social() {
  return (
    <div className="bg-gray-100 min-h-screen p-4 sm:p-8 font-sans antialiased">
      {/* Social Feed Header */}
      <header className="flex justify-between items-center bg-white p-4 sm:p-6 rounded-2xl shadow-md mb-8 sticky top-0 z-10">
        <h1 className="text-2xl sm:text-3xl font-bold text-gray-800">
          <span role="img" aria-label="leaf-emoji">🍃</span> Eco Feed
        </h1>
        <div className="flex items-center space-x-2 sm:space-x-4">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-gray-500 cursor-pointer hover:text-green-600 transition-colors" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v.01M12 8v.01M12 12v.01M12 16v.01M12 20v.01" />
          </svg>
          <img
            src="https://placehold.co/150x150/8A2BE2/FFFFFF?text=YOU"
            alt="User profile"
            className="w-8 h-8 sm:w-10 sm:h-10 rounded-full border-2 border-green-500 cursor-pointer"
          />
        </div>
      </header>

      {/* Main content area - Posts */}
      <main className="max-w-screen-xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
        {postsData.map((post) => (
          <div key={post.id} className="bg-white rounded-3xl shadow-lg overflow-hidden">
            {/* Post Header */}
            <div className="flex items-center p-4 sm:p-6 space-x-4">
              <img src={post.userImage} alt={`${post.user} profile`} className="w-12 h-12 rounded-full border border-gray-200" />
              <div>
                <h2 className="font-bold text-lg text-gray-800">{post.user}</h2>
                <p className="text-sm text-gray-500">{post.time}</p>
              </div>
            </div>

            {/* Post Image */}
            <img src={post.postImage} alt="Post content" className="w-full h-auto object-cover" />

            {/* Post Body */}
            <div className="p-4 sm:p-6">
              <p className="text-gray-700 leading-relaxed mb-4">{post.text}</p>
              
              {/* Engagement Metrics */}
              <div className="flex items-center space-x-6 text-gray-500 text-sm">
                <div className="flex items-center space-x-1">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-red-500" viewBox="0 0 20 20" fill="currentColor">
                    <path fillRule="evenodd" d="M3.172 5.172a4 4 0 015.656 0L10 6.343l1.172-1.171a4 4 0 115.656 5.656L10 17.657l-6.828-6.829a4 4 0 010-5.656z" clipRule="evenodd" />
                  </svg>
                  <span>{post.likes}</span>
                </div>
                <div className="flex items-center space-x-1">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.712A9.95 9.95 0 0112 10a9.95 9.95 0 017.618 3.548 9.954 9.954 0 01-1.288 3.546M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.712A9.95 9.95 0 0112 10a9.95 9.95 0 017.618 3.548 9.954 9.954 0 01-1.288 3.546" />
                  </svg>
                  <span>{post.comments}</span>
                </div>
              </div>
            </div>
          </div>
        ))}
      </main>
    </div>
  );
}
export { Social };
