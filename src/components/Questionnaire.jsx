import React, { useState } from "react";

const Questionnaire = ({ onSubmit }) => {
  const [formData, setFormData] = useState({
    interest: "",
    strength: "",
    goal: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(formData);
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-4">
      <form
        onSubmit={handleSubmit}
        className="bg-white p-8 rounded-2xl shadow-xl w-full max-w-md space-y-6"
      >
        <h2 className="text-2xl font-bold text-center">
          Tell us about you
        </h2>

        <input
          type="text"
          name="interest"
          placeholder="What are you interested in?"
          value={formData.interest}
          onChange={handleChange}
          className="w-full p-3 border rounded-lg"
          required
        />

        <input
          type="text"
          name="strength"
          placeholder="Your strongest subject?"
          value={formData.strength}
          onChange={handleChange}
          className="w-full p-3 border rounded-lg"
          required
        />

        <input
          type="text"
          name="goal"
          placeholder="Your career goal?"
          value={formData.goal}
          onChange={handleChange}
          className="w-full p-3 border rounded-lg"
          required
        />

        <button
          type="submit"
          className="w-full bg-gradient-to-r from-blue-600 to-green-600 text-white py-3 rounded-lg font-bold"
        >
          Get My Recommendations
        </button>
      </form>
    </div>
  );
};

export default Questionnaire;