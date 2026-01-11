import React, { useState } from "react";

export default function SignIn({ onSignIn }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = () => {
    // Here you can add actual login validation logic
    // For now, we just move to onboarding
    if (email && password) {
      onSignIn(); // Trigger the App.jsx callback
    } else {
      alert("Please enter email and password");
    }
  };

  const handleAnonymousLogin = () => {
    onSignIn(); // Directly move to onboarding
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-green-50 to-blue-50">
      <div className="w-full max-w-md px-6 text-center relative">
        {/* Logo Top Left */}
        <div className="absolute top-4 left-6 flex items-center space-x-2">
          <img
            src="/logo.png"
            alt="EcoLearn Logo"
            className="h-6 w-6"
          />
          <span className="text-lg font-semibold text-green-700">Vriksham</span>
        </div>

        {/* Globe Icon */}
        <div className="flex justify-center mb-4">
          <div className="h-12 w-12 rounded-full bg-blue-600 flex items-center justify-center">
            <span className="text-2xl">🌍</span>
          </div>
        </div>

        {/* Heading */}
        <h1 className="text-2xl font-bold text-gray-800 mb-2">Welcome to EcoLearn</h1>
        <p className="text-gray-600 text-sm mb-6">
          Join the gamified environmental education platform designed for
          students and institutes. Learn, explore, and take action for a
          sustainable future!
        </p>

        {/* Form */}
        <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400"
          />
          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400"
          />

          <button
            type="button"
            onClick={handleLogin}
            className="w-full py-2 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold rounded-md"
          >
            Sign in
          </button>
        </form>

        {/* Sign Up link */}
        <div className="mt-3 text-sm text-gray-600">
          Don’t have an account?{" "}
          <a href="/signup" className="text-indigo-600 font-medium">
            Sign up instead
          </a>
        </div>

        {/* Divider */}
        <div className="flex items-center my-4">
          <hr className="flex-grow border-gray-300" />
          <span className="px-2 text-gray-400 text-sm">or</span>
          <hr className="flex-grow border-gray-300" />
        </div>

        {/* Anonymous Sign-in */}
        <button
          type="button"
          onClick={handleAnonymousLogin}
          className="w-full py-2 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold rounded-md"
        >
          Sign in anonymously
        </button>
      </div>
    </div>
  );
}
