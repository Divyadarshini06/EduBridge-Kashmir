import React, { useState } from "react";
import "./CareerAssessment.css";

function CareerAssessment() {
  const [answers, setAnswers] = useState({});
  const [result, setResult] = useState("");
  const [loading, setLoading] = useState(false);

  const handleAnswer = (q, ans) => {
    setAnswers({ ...answers, [q]: ans });
  };

  const submitAssessment = async () => {
    if (Object.keys(answers).length < 3) {
      alert("Please answer all questions before submitting!");
      return;
    }
    setLoading(true);
    const res = await fetch("/api/chat", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        message: `Based on these answers: ${JSON.stringify(
          answers
        )}, suggest best suitable careers for a student.`,
        language: "english",
      }),
    });
    const data = await res.json();
    setResult(data.response || "No result found.");
    setLoading(false);
  };

  return (
    <div className="assessment-page">
      <header className="assessment-header">
        <h2>Career Assessment</h2>
        <p>Find your ideal career path by answering a few simple questions.</p>
      </header>

      <section className="assessment-content">
        <div className="question">
          <p>1. What type of problems do you enjoy solving?</p>
          <button onClick={() => handleAnswer("q1", "technical")}>Technical</button>
          <button onClick={() => handleAnswer("q1", "creative")}>Creative</button>
          <button onClick={() => handleAnswer("q1", "social")}>Social</button>
        </div>

        <div className="question">
          <p>2. Which environment do you prefer working in?</p>
          <button onClick={() => handleAnswer("q2", "team")}>Team Environment</button>
          <button onClick={() => handleAnswer("q2", "solo")}>Independent</button>
          <button onClick={() => handleAnswer("q2", "outdoors")}>Outdoors</button>
        </div>

        <div className="question">
          <p>3. What motivates you the most?</p>
          <button onClick={() => handleAnswer("q3", "impact")}>Making Impact</button>
          <button onClick={() => handleAnswer("q3", "money")}>Financial Growth</button>
          <button onClick={() => handleAnswer("q3", "innovation")}>Innovation</button>
        </div>

        <button
          className="submit-btn"
          onClick={submitAssessment}
          disabled={loading}
        >
          {loading ? "Analyzing..." : "Submit & Analyze"}
        </button>

        {result && (
          <div className="result-box">
            <h3>AI Career Suggestion</h3>
            <p>{result}</p>
          </div>
        )}
      </section>
    </div>
  );
}

export default CareerAssessment;
