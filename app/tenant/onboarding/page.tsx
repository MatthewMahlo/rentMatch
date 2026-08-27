"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

const steps = [
  "Location",
  "Budget",
  "Property",
  "Move-in",
  "Preferences",
];

export default function TenantOnboarding() {
  const router = useRouter();

  const [step, setStep] = useState(0);

  const [preferences, setPreferences] = useState({
    location: "",
    minBudget: "",
    maxBudget: "",
    bedrooms: "2",
    moveIn: "",
    parking: false,
    furnished: false,
    petFriendly: false,
  });
  const nextStep = () => {
    if (step < steps.length - 1) {
      setStep(step + 1);
    }
  };

  const previousStep = () => {
    if (step > 0) {
      setStep(step - 1);
    }
  };

  return (
    <main className="min-h-screen bg-[#F8FAF8] text-[#10231A]">
      {/* Header */}
      <header className="mx-auto flex max-w-6xl items-center justify-between px-6 py-6">
        <div className="text-2xl font-bold">
          Rent<span className="text-[#22A447]">Match</span>
        </div>

        <div className="text-sm text-gray-500">
          Step {step + 1} of {steps.length}
        </div>
      </header>

      {/* Progress */}
      <div className="mx-auto max-w-2xl px-6">
        <div className="h-2 overflow-hidden rounded-full bg-gray-200">
          <div
            className="h-full rounded-full bg-[#22A447] transition-all duration-300"
            style={{
              width: `${((step + 1) / steps.length) * 100}%`,
            }}
          />
        </div>
      </div>

      {/* Content */}
      <section className="mx-auto max-w-2xl px-6 pb-20 pt-16">
        {step === 0 && (
          <div>
            <p className="font-semibold text-[#22A447]">
              LET&apos;S GET STARTED
            </p>

            <h1 className="mt-3 text-4xl font-bold">
              Where are you looking?
            </h1>

            <p className="mt-3 text-gray-500">
              Tell us where you like to find your next home.
            </p>

            <div className="mt-10">
              <label className="text-sm font-semibold">
                City or suburb
              </label>

              <input
                value={preferences.location}
                onChange={(e) =>
                  setPreferences({
                    ...preferences,
                    location: e.target.value,
                  })
                }
                placeholder="e.g. Pretoria East"
                className="mt-2 w-full rounded-2xl border border-gray-200 bg-white px-5 py-4 outline-none transition focus:border-[#22A447]"
              />
            </div>
          </div>
        )}

        {step === 1 && (
          <div>
            <p className="font-semibold text-[#22A447]">
              YOUR BUDGET
            </p>

            <h1 className="mt-3 text-4xl font-bold">
              What can you comfortably afford?
            </h1>

            <p className="mt-3 text-gray-500">
              We use this to find properties within your range.
            </p>

            <div className="mt-10 grid gap-5 sm:grid-cols-2">
              <div>
                <label className="text-sm font-semibold">
                  Minimum
                </label>

                <input
                  type="number"
                  value={preferences.minBudget}
                  onChange={(e) =>
                    setPreferences({
                      ...preferences,
                      minBudget: e.target.value,
                    })
                  }
                  placeholder="R5,000"
                  className="mt-2 w-full rounded-2xl border border-gray-200 bg-white px-5 py-4 outline-none focus:border-[#22A447]"
                />
              </div>

              <div>
                <label className="text-sm font-semibold">
                  Maximum
                </label>

                <input
                  type="number"
                  value={preferences.maxBudget}
                  onChange={(e) =>
                    setPreferences({
                      ...preferences,
                      maxBudget: e.target.value,
                    })
                  }
                  placeholder="R12,000"
                  className="mt-2 w-full rounded-2xl border border-gray-200 bg-white px-5 py-4 outline-none focus:border-[#22A447]"
                />
              </div>
            </div>
          </div>
        )}

        {step === 2 && (
          <div>
            <p className="font-semibold text-[#22A447]">
              YOUR HOME
            </p>

            <h1 className="mt-3 text-4xl font-bold">
              What kind of place do you need?
            </h1>

            <p className="mt-3 text-gray-500">
              Choose the number of bedrooms you prefer.
            </p>

            <div className="mt-10 grid grid-cols-4 gap-3">
              {["1", "2", "3", "4+"].map((room) => (
                <button
                  key={room}
                  onClick={() =>
                    setPreferences({
                      ...preferences,
                      bedrooms: room,
                    })
                  }
                  className={`rounded-2xl border p-5 font-semibold transition ${
                    preferences.bedrooms === room
                      ? "border-[#22A447] bg-[#EAF6ED] text-[#22A447]"
                      : "border-gray-200 bg-white hover:border-gray-300"
                  }`}
                >
                  {room}
                </button>
              ))}
            </div>
          </div>
        )}

        {step === 3 && (
          <div>
            <p className="font-semibold text-[#22A447]">
              MOVING DAY
            </p>

            <h1 className="mt-3 text-4xl font-bold">
              When are you looking to move?
            </h1>

            <p className="mt-3 text-gray-500">
              This helps us prioritize properties that are actually
              available when you need them.
            </p>

            <input
              type="month"
              value={preferences.moveIn}
              onChange={(e) =>
                setPreferences({
                  ...preferences,
                  moveIn: e.target.value,
                })
              }
              className="mt-10 w-full rounded-2xl border border-gray-200 bg-white px-5 py-4 outline-none focus:border-[#22A447]"
            />
          </div>
        )}

        {step === 4 && (
          <div>
            <p className="font-semibold text-[#22A447]">
              THE LITTLE THINGS
            </p>

            <h1 className="mt-3 text-4xl font-bold">
              What matters to you?
            </h1>

            <p className="mt-3 text-gray-500">
              Select anything you like your new home to have.
            </p>

            <div className="mt-10 space-y-3">
              {[
                ["parking", "🚗", "Parking"],
                ["furnished", "🛋️", "Furnished"],
                ["petFriendly", "🐾", "Pet friendly"],
              ].map(([key, icon, label]) => (
                <button
                  key={key}
                  onClick={() =>
                    setPreferences({
                      ...preferences,
                      [key]:
                        !preferences[
                          key as keyof typeof preferences
                        ],
                    })
                  }
                  className={`flex w-full items-center justify-between rounded-2xl border p-5 text-left transition ${
                    preferences[
                      key as keyof typeof preferences
                    ]
                      ? "border-[#22A447] bg-[#EAF6ED]"
                      : "border-gray-200 bg-white"
                  }`}
                >
                  <span className="flex items-center gap-4">
                    <span className="text-2xl">{icon}</span>
                    <span className="font-semibold">{label}</span>
                  </span>

                  <span className="text-[#22A447]">
                    {preferences[
                      key as keyof typeof preferences
                    ]
                      ? "✓"
                      : ""}
                  </span>
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Navigation */}
        <div className="mt-12 flex items-center justify-between">
          <button
            onClick={previousStep}
            disabled={step === 0}
            className="rounded-full px-6 py-3 font-semibold text-gray-500 disabled:invisible"
          >
            ← Back
          </button>

         <button
  onClick={() => {
    if (step === steps.length - 1) {
      router.push("/tenant/discover");
    } else {
      nextStep();
    }
  }}
  className="rounded-full bg-[#22A447] px-8 py-4 font-semibold text-white shadow-lg shadow-green-100"
>
  {step === steps.length - 1
    ? "Find my matches →"
    : "Continue →"}
</button>
        </div>
      </section>
    </main>
  );
}