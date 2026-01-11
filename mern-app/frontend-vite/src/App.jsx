import React from 'react';
import SignInForm from './SignInForm';
import './App.css';
import { Dashboard } from '../components/Dashboard';
import SignIn from './SignIn';
import TrackerForm from '../components/TrackerForm';
function App() {
  return (
    <div className="App">
      <div className="min-h-screen bg-gray-100 flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
        <Dashboard />
      </div>
    </div>
  );
}

export default App;

// import React, { useState } from 'react';
// import './App.css';

// import { Dashboard } from '../components/Dashboard';
// import { OnboardingFlow } from '../components/OnboardingFlow';
// import SignIn from './SignIn';


// function App() {
//   const [step, setStep] = useState('onboarding'); // start with onboarding

//   // Called when onboarding is complete → go to SignIn
//   const handleOnboardingComplete = () => {
//     setStep('signin');
//   };

//   // Called when sign-in is complete → go to Dashboard
//   const handleSignIn = () => {
//     setStep('dashboard');
//   };

//   return (
//     <div className="App">
//       {step === 'onboarding' && (
//         <OnboardingFlow onComplete={handleOnboardingComplete} />
//       )}
//       {step === 'signin' && <SignIn onSignIn={handleSignIn} />}
//       {step === 'dashboard' && <Dashboard />}
//     </div>
//   );
// }

// export default App;
// // frontend/src/App.jsx
// import React from "react";

// import { useState } from "react";
// import TrackerForm from "../components/TrackerForm.jsx";
// import ResultCard from "../components/ResultCard.jsx";

// function App() {
//     const [result, setResult] = useState(null);
//     const [formData, setFormData] = useState(null);

//     const handleResult = (res, data) => {
//         setResult(res);
//         setFormData(data);
//     }

//     return (
//         <div className="min-h-screen bg-green-50 p-8">
//             <h1 className="text-3xl font-bold text-center mb-6">Carbon Footprint Tracker</h1>
//             <TrackerForm onResult={handleResult} />
//             {result && <ResultCard result={result} formData={formData} />}
//         </div>
//     );
// }

// export default App;