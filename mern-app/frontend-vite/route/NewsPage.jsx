import React from "react";
import { useNavigate } from "react-router-dom";

export function NewsPage() {
  const navigate = useNavigate();

  return (
    <div className="p-8">
      <h1 className="text-3xl font-bold mb-4">📰 Environmental News</h1>
      <p>Here you’ll see the latest environmental news and discoveries.</p>

      <button
        onClick={() => navigate("/explore")}
        className="mt-6 bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600"
      >
        ⬅ Back to Explore
      </button>
    </div>
  );
}
