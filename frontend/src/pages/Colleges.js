// src/pages/Colleges.js
import React, { useState, useEffect } from "react";
import "./Colleges.css";

const Colleges = () => {
  const [colleges, setColleges] = useState([]);
  const [filteredColleges, setFilteredColleges] = useState([]);
  const [selectedCollege, setSelectedCollege] = useState(null);
  const [query, setQuery] = useState("");
  const [loading, setLoading] = useState(false);

  // VR popups
  const [showVR, setShowVR] = useState(false);
  const [showVR1, setShowVR1] = useState(false);
  const [showVR2, setShowVR2] = useState(false);

  useEffect(() => {
    const data = [
      {
        id: 1,
        name: "Kashmir University",
        location: "Srinagar",
        courses: ["Engineering", "Science", "Arts"],
        cutoff: "85%",
        facilities: "Library, Hostels, Labs",
      },
      {
        id: 2,
        name: "Islamic University of Science and Technology",
        location: "Awantipora",
        courses: ["Technology", "Management", "Humanities"],
        cutoff: "80%",
        facilities: "WiFi, Hostel, Sports Complex",
      },
      {
        id: 3,
        name: "NIT Srinagar",
        location: "Srinagar",
        courses: ["Engineering", "Computer Science", "Electronics"],
        cutoff: "90%",
        facilities: "Labs, Library, Hostel, Sports",
      },
    ];
    setColleges(data);
    setFilteredColleges(data);
  }, []);

  // Handle search using Gemini API (AI filter)
  const handleSearch = async (e) => {
    e.preventDefault();
    if (!query.trim()) {
      setFilteredColleges(colleges);
      return;
    }
    setLoading(true);

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          message: `List colleges in Kashmir that match: ${query}`,
          language: "english",
        }),
      });
      const data = await res.json();

      // Try to match response to college list
      const results = colleges.filter((c) =>
        c.name.toLowerCase().includes(query.toLowerCase())
      );

      setFilteredColleges(results.length > 0 ? results : colleges);
      console.log("AI search result:", data.response);
    } catch (err) {
      console.error("Error fetching Gemini:", err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="colleges-container">
      <h2>Top Colleges in Kashmir</h2>
      <p>Search, explore, and experience college life virtually.</p>

      {/* 🔍 Search Bar */}
      <form className="search-bar" onSubmit={handleSearch}>
        <input
          type="text"
          placeholder="Search colleges, courses, or locations..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
        <button type="submit" disabled={loading}>
          {loading ? "Searching..." : "Search"}
        </button>
      </form>

      {/* 🏫 College List */}
      <div className="college-list">
        {filteredColleges.map((college) => (
          <div
            key={college.id}
            className="college-card"
            onClick={() => setSelectedCollege(college)}
          >
            <h3>{college.name}</h3>
            <p>{college.location}</p>
          </div>
        ))}
      </div>

      {/* 🪟 Modal Popup */}
      {selectedCollege && (
        <div className="modal-overlay" onClick={() => setSelectedCollege(null)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <h2>{selectedCollege.name}</h2>
            <p>
              <strong>Location:</strong> {selectedCollege.location}
            </p>
            <p>
              <strong>Courses:</strong> {selectedCollege.courses.join(", ")}
            </p>
            <p>
              <strong>Cutoff:</strong> {selectedCollege.cutoff}
            </p>
            <p>
              <strong>Facilities:</strong> {selectedCollege.facilities}
            </p>
            <button onClick={() => setSelectedCollege(null)}>Close</button>
          </div>
        </div>
      )}

      {/* 🎧 VR Exploration Section */}
      <section className="vr-section">
        <h3>VR Exploration</h3>
        <button className="vr-button" onClick={() => setShowVR(!showVR)}>
          🎧 Explore in VR
        </button>

        {showVR && (
          <div className="vr-popup">
            <button onClick={() => setShowVR1(!showVR1)}>
              🎓 VR College Tour
            </button>
            <button onClick={() => setShowVR2(!showVR2)}>
              🧠 VR 3D Profession Practice
            </button>
          </div>
        )}

        {showVR1 && (
          <div className="vr-window">
            🎓 VR College Tour — <i>Coming Soon...</i>
          </div>
        )}
        {showVR2 && (
          <div className="vr-window">
            🧠 VR 3D Profession Practice — <i>Coming Soon...</i>
          </div>
        )}
      </section>
    </div>
  );
};

export default Colleges;
