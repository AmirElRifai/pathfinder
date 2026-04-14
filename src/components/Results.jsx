import React from "react";

const Results = ({ data }) => {
  const generateRecommendation = () => {
    if (data.interest.toLowerCase().includes("tech")) {
      return "💻 You should explore Computer Science or AI!";
    }
    if (data.strength.toLowerCase().includes("math")) {
      return "📊 You might fit well in Data Science or Engineering!";
    }
    return "🎯 A Business or Management path could be a great fit!";
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-4 text-center">
      <div className="bg-white p-8 rounded-2xl shadow-xl max-w-md">
        <h2 className="text-2xl font-bold mb-4">
          Your AI Recommendation
        </h2>

        <p className="text-lg">{generateRecommendation()}</p>

        <button
          onClick={() => window.location.reload()}
          className="mt-6 px-6 py-3 bg-blue-600 text-white rounded-lg"
        >
          Start Again
        </button>
      </div>
    </div>
  );
};

export default Results;