import React, { useState } from "react";
import "./ROICalculator.css";

function ROICalculator() {
  const [fees, setFees] = useState("");
  const [salary, setSalary] = useState("");
  const [years, setYears] = useState("");
  const [roi, setRoi] = useState(null);

  const calculateROI = () => {
    if (!fees || !salary || !years) {
      alert("Please fill all the fields!");
      return;
    }
    const roiValue = ((salary * years - fees) / fees) * 100;
    setRoi(roiValue.toFixed(2));
  };

  return (
    <div className="roi-page">
      <header className="roi-header">
        <h2>ROI Calculator</h2>
        <p>Estimate your return on investment for your education or course.</p>
      </header>

      <section className="roi-content">
        <div className="roi-form">
          <input
            type="number"
            placeholder="Course Fees (in ₹)"
            value={fees}
            onChange={(e) => setFees(e.target.value)}
          />
          <input
            type="number"
            placeholder="Expected Annual Salary (in ₹)"
            value={salary}
            onChange={(e) => setSalary(e.target.value)}
          />
          <input
            type="number"
            placeholder="Work Duration (years)"
            value={years}
            onChange={(e) => setYears(e.target.value)}
          />
          <button onClick={calculateROI}>Calculate ROI</button>
        </div>

        {roi && (
          <div className="roi-result">
            <h3>Estimated ROI</h3>
            <p>
              Your education investment returns an estimated <strong>{roi}%</strong> over {years} years.
            </p>
          </div>
        )}
      </section>
    </div>
  );
}

export default ROICalculator;
