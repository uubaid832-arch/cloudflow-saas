import { useState, useContext } from "react";
import { useNavigate } from "react-router-dom";

import ProgressBar from "../components/onboarding/ProgressBar";
import { UserContext } from "../context/UserContext";

function Onboarding() {
  const [step, setStep] = useState(1);
  const [error, setError] = useState("");

  const { userData, setUserData } = useContext(UserContext);

  const navigate = useNavigate();

  // Step 1 Validation
  const validateStep1 = () => {
    if (!userData.fullName.trim()) {
      setError("Full Name is required");
      return false;
    }

    if (!userData.email.trim()) {
      setError("Email is required");
      return false;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailRegex.test(userData.email)) {
      setError("Please enter a valid email address");
      return false;
    }

    if (!userData.phone.trim()) {
      setError("Phone Number is required");
      return false;
    }

    setError("");
    return true;
  };

  // Step 2 Validation
  const validateStep2 = () => {
    if (!userData.company.trim()) {
      setError("Company Name is required");
      return false;
    }

    if (!userData.industry.trim()) {
      setError("Industry is required");
      return false;
    }

    if (!userData.teamSize.trim()) {
      setError("Team Size is required");
      return false;
    }

    setError("");
    return true;
  };

  // Step 3 Validation
  const validateStep3 = () => {
    if (!userData.plan) {
      setError("Please select a plan");
      return false;
    }

    setError("");
    return true;
  };

  // Step 4 Validation
  const validateStep4 = () => {
    if (!userData.workspace.trim()) {
      setError("Workspace Name is required");
      return false;
    }

    if (!userData.timezone.trim()) {
      setError("Timezone is required");
      return false;
    }

    setError("");
    return true;
  };

  return (
    <div className="min-h-screen bg-slate-950 text-white">
      <div className="max-w-3xl mx-auto py-20 px-6">
        <h1 className="text-4xl font-bold mb-8">Customer Onboarding</h1>

        <ProgressBar step={step} />

        {error && (
          <div className="bg-red-500/20 border border-red-500 text-red-400 p-3 rounded-lg mb-6">
            {error}
          </div>
        )}

        {/* STEP 1 */}
        {step === 1 && (
          <div>
            <h2 className="text-2xl mb-6">Personal Information</h2>

            <div className="space-y-4">
              <input
                type="text"
                placeholder="Full Name"
                value={userData.fullName}
                onChange={(e) =>
                  setUserData({
                    ...userData,
                    fullName: e.target.value,
                  })
                }
                className="w-full p-4 bg-slate-900 rounded-lg border border-slate-700"
              />

              <input
                type="email"
                placeholder="Email"
                value={userData.email}
                onChange={(e) =>
                  setUserData({
                    ...userData,
                    email: e.target.value,
                  })
                }
                className="w-full p-4 bg-slate-900 rounded-lg border border-slate-700"
              />

              <input
                type="text"
                placeholder="Phone Number"
                value={userData.phone}
                onChange={(e) =>
                  setUserData({
                    ...userData,
                    phone: e.target.value,
                  })
                }
                className="w-full p-4 bg-slate-900 rounded-lg border border-slate-700"
              />

              <button
                onClick={() => {
                  if (validateStep1()) {
                    setStep(2);
                  }
                }}
                className="bg-cyan-500 hover:bg-cyan-600 px-6 py-3 rounded-lg"
              >
                Next
              </button>
            </div>
          </div>
        )}

        {/* STEP 2 */}
        {step === 2 && (
          <div>
            <h2 className="text-2xl mb-6">Company Information</h2>

            <div className="space-y-4">
              <input
                type="text"
                placeholder="Company Name"
                value={userData.company}
                onChange={(e) =>
                  setUserData({
                    ...userData,
                    company: e.target.value,
                  })
                }
                className="w-full p-4 bg-slate-900 rounded-lg border border-slate-700"
              />

              <input
                type="text"
                placeholder="Industry"
                value={userData.industry}
                onChange={(e) =>
                  setUserData({
                    ...userData,
                    industry: e.target.value,
                  })
                }
                className="w-full p-4 bg-slate-900 rounded-lg border border-slate-700"
              />

              <input
                type="text"
                placeholder="Team Size"
                value={userData.teamSize}
                onChange={(e) =>
                  setUserData({
                    ...userData,
                    teamSize: e.target.value,
                  })
                }
                className="w-full p-4 bg-slate-900 rounded-lg border border-slate-700"
              />

              <div className="flex gap-4">
                <button
                  onClick={() => setStep(1)}
                  className="bg-gray-600 px-6 py-3 rounded-lg"
                >
                  Back
                </button>

                <button
                  onClick={() => {
                    if (validateStep2()) {
                      setStep(3);
                    }
                  }}
                  className="bg-cyan-500 hover:bg-cyan-600 px-6 py-3 rounded-lg"
                >
                  Next
                </button>
              </div>
            </div>
          </div>
        )}

        {/* STEP 3 */}
        {step === 3 && (
          <div>
            <h2 className="text-2xl mb-6">Choose Plan</h2>

            <div className="grid md:grid-cols-3 gap-4">
              {["Starter", "Professional", "Enterprise"].map((plan) => (
                <div
                  key={plan}
                  onClick={() =>
                    setUserData({
                      ...userData,
                      plan,
                    })
                  }
                  className={`p-6 rounded-xl cursor-pointer border transition
                    ${
                      userData.plan === plan
                        ? "border-cyan-500 bg-slate-800"
                        : "border-slate-700"
                    }`}
                >
                  <h3 className="text-xl font-bold">{plan}</h3>
                </div>
              ))}
            </div>

            <div className="flex gap-4 mt-6">
              <button
                onClick={() => setStep(2)}
                className="bg-gray-600 px-6 py-3 rounded-lg"
              >
                Back
              </button>

              <button
                onClick={() => {
                  if (validateStep3()) {
                    setStep(4);
                  }
                }}
                className="bg-cyan-500 hover:bg-cyan-600 px-6 py-3 rounded-lg"
              >
                Next
              </button>
            </div>
          </div>
        )}

        {/* STEP 4 */}
        {step === 4 && (
          <div>
            <h2 className="text-2xl mb-6">Workspace Setup</h2>

            <div className="space-y-4">
              <input
                type="text"
                placeholder="Workspace Name"
                value={userData.workspace}
                onChange={(e) =>
                  setUserData({
                    ...userData,
                    workspace: e.target.value,
                  })
                }
                className="w-full p-4 bg-slate-900 rounded-lg border border-slate-700"
              />

              <input
                type="text"
                placeholder="Timezone"
                value={userData.timezone}
                onChange={(e) =>
                  setUserData({
                    ...userData,
                    timezone: e.target.value,
                  })
                }
                className="w-full p-4 bg-slate-900 rounded-lg border border-slate-700"
              />

              <div className="flex gap-4">
                <button
                  onClick={() => setStep(3)}
                  className="bg-gray-600 px-6 py-3 rounded-lg"
                >
                  Back
                </button>

                <button
                  onClick={() => {
                    if (validateStep4()) {
                      navigate("/success");
                    }
                  }}
                  className="bg-green-500 hover:bg-green-600 px-6 py-3 rounded-lg"
                >
                  Finish Setup
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default Onboarding;
