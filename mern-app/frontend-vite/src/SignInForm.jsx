import React, { useState } from "react";

export function SignInForm({ onSignIn }) {
  const [flow, setFlow] = useState("signIn");
  const [submitting, setSubmitting] = useState(false);
  const [toast, setToast] = useState(null);

  const showToast = (message, type = "error") => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 4000);
  };

  const handleFormSubmit = (emailValue, passwordValue) => {
    setSubmitting(true);

    // Simulate API delay
    setTimeout(() => {
      if (!emailValue || !passwordValue) {
        showToast("Please fill all fields");
        setSubmitting(false);
        return;
      }

      if (flow === "signIn") {
        // Demo: accept any password for sign in
        if (passwordValue === "1234" || passwordValue.length >= 6) {
          showToast("Signed in successfully!", "success");
          onSignIn({
            email: emailValue,
            id: `user_${Date.now()}`,
            profile: {
              onboardingCompleted: false
            }
          });
        } else {
          showToast("Invalid password. Please try again.");
        }
      } else {
        // Sign up flow
        if (passwordValue.length < 6) {
          showToast("Password must be at least 6 characters long");
        } else {
          showToast("Account created successfully!", "success");
          onSignIn({
            email: emailValue,
            id: `user_${Date.now()}`,
            profile: {
              onboardingCompleted: false
            }
          });
        }
      }
      setSubmitting(false);
    }, 1000);
  };

  return (
    <div className="w-full">
      {/* Toast notification */}
      {toast && (
        <div className={`mb-4 p-3 rounded-md text-sm font-medium ${
          toast.type === "success" 
            ? "bg-green-50 text-green-800 border border-green-200" 
            : "bg-red-50 text-red-800 border border-red-200"
        }`}>
          {toast.message}
        </div>
      )}

      <div className="flex flex-col gap-4">
        <input
          className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-green-500 focus:outline-none transition-colors"
          type="email"
          name="email"
          placeholder="Email"
          required
          id="email-input"
        />
        <input
          className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-green-500 focus:outline-none transition-colors"
          type="password"
          name="password"
          placeholder="Password"
          required
          id="password-input"
        />
        <button 
          className="w-full bg-green-500 hover:bg-green-600 disabled:bg-gray-300 disabled:cursor-not-allowed text-white py-3 rounded-lg font-semibold transition-colors"
          onClick={(e) => {
            e.preventDefault();
            const emailInput = document.getElementById('email-input');
            const passwordInput = document.getElementById('password-input');
            
            if (emailInput.value && passwordInput.value) {
              handleFormSubmit(emailInput.value, passwordInput.value);
            }
          }}
          disabled={submitting}
        >
          {submitting ? "Processing..." : (flow === "signIn" ? "Sign in" : "Sign up")}
        </button>
        
        <div className="text-center text-sm text-gray-600">
          <span>
            {flow === "signIn"
              ? "Don't have an account? "
              : "Already have an account? "}
          </span>
          <button
            type="button"
            className="text-green-500 hover:text-green-600 hover:underline font-medium cursor-pointer transition-colors"
            onClick={() => setFlow(flow === "signIn" ? "signUp" : "signIn")}
          >
            {flow === "signIn" ? "Sign up instead" : "Sign in instead"}
          </button>
        </div>
      </div>
    </div>
  );
}
export default SignInForm;