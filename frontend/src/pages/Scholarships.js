import React, { useEffect, useState } from 'react';
import './Scholarships.css';

function Scholarships() {
  const [scholarships, setScholarships] = useState([]);
  const [loading, setLoading] = useState(true);
  const [info, setInfo] = useState('');
  const [filter, setFilter] = useState('All');
  const [selectedScholarship, setSelectedScholarship] = useState(null);
  const [aiSuggestion, setAiSuggestion] = useState('');

  useEffect(() => {
    // Fetch Gemini-generated intro/info
    fetch('/api/chat', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        message:
          'Write a professional, detailed introduction for a Scholarships page for Kashmiri students. Explain how students can explore, apply, and benefit from scholarships through EduBridge Kashmir.',
        language: 'english',
      }),
    })
      .then(res => res.json())
      .then(data => setInfo(data.response || ''));

    // Fetch Scholarships Data
    fetch('/api/scholarships')
      .then(res => res.json())
      .then(data => {
        if (data.scholarships && data.scholarships.length > 0) {
          setScholarships(data.scholarships);
        } else {
          // Use mock data if API returns empty
          setScholarships(mockScholarships);
        }
        setLoading(false);
      })
      .catch(() => {
        // Use mock data if API fails
        setScholarships(mockScholarships);
        setLoading(false);
      });
  }, []);

  // Mock scholarships data
  const mockScholarships = [
    {
      id: 1,
      name: 'Prime Minister’s Special Scholarship Scheme (PMSSS)',
      provider: 'AICTE, Government of India',
      amount: '₹1,30,000 per year + maintenance',
      eligibility:
        'For J&K and Ladakh students who passed Class 12 from a recognized board.',
      deadline: '2025-06-30',
      target_group: 'Kashmiri Students',
      application_link: 'https://www.aicte-india.org/bureaus/jk',
    },
    {
      id: 2,
      name: 'Maulana Azad National Fellowship (MANF)',
      provider: 'UGC',
      amount: '₹25,000 – ₹28,000 per month',
      eligibility:
        'Minority students pursuing M.Phil. or Ph.D. from recognized universities.',
      deadline: '2025-09-15',
      target_group: 'Minority',
      application_link: 'https://ugc.ac.in/manf',
    },
    {
      id: 3,
      name: 'Post-Matric Scholarship for Scheduled Tribe Students',
      provider: 'Ministry of Tribal Affairs',
      amount: '₹12,000 – ₹20,000 per annum',
      eligibility: 'ST category students from J&K enrolled in higher education.',
      deadline: '2025-08-10',
      target_group: 'Tribal Students',
      application_link: 'https://scholarships.gov.in/',
    },
  ];

  const filteredScholarships =
    filter === 'All'
      ? scholarships
      : scholarships.filter(
          s =>
            s.target_group &&
            s.target_group.toLowerCase().includes(filter.toLowerCase())
        );

  const handleAISuggestion = async () => {
    setAiSuggestion('Generating AI recommendation...');
    try {
      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message:
            'Suggest top 3 scholarships for Kashmiri students pursuing higher education in India and abroad, based on relevance and support.',
          language: 'english',
        }),
      });
      const data = await res.json();
      setAiSuggestion(data.response || 'No AI suggestions available.');
    } catch (err) {
      setAiSuggestion('Error fetching AI suggestion.');
    }
  };

  return (
    <div className="scholarships-page">
      <header className="scholarships-header">
        <h2>Scholarships</h2>
        <p>
          Explore educational opportunities with scholarships for Kashmiri
          students. Find eligibility, deadlines, and application details below.
        </p>
      </header>

      <section className="scholarships-info">
        {info && <div className="scholarships-intro">{info}</div>}
      </section>

      <div className="scholarships-controls">
        <select
          value={filter}
          onChange={e => setFilter(e.target.value)}
          className="scholarships-filter"
        >
          <option value="All">All</option>
          <option value="Women">Women</option>
          <option value="Minority">Minority</option>
          <option value="General">General</option>
          <option value="Students">Students</option>
        </select>

        <button className="ai-suggest-btn" onClick={handleAISuggestion}>
          🤖 Suggest Best for Me
        </button>
      </div>

      {aiSuggestion && (
        <div className="ai-suggestion-box">
          <h4>AI Recommendation:</h4>
          <p>{aiSuggestion}</p>
        </div>
      )}

      <section className="scholarships-list">
        {loading ? (
          <div className="scholarships-loading">
            Fetching scholarships for you...
          </div>
        ) : filteredScholarships.length === 0 ? (
          <div className="scholarships-empty">No scholarships found.</div>
        ) : (
          filteredScholarships.map(scholarship => (
            <div
              className="scholarship-card"
              key={scholarship.id}
              onClick={() => setSelectedScholarship(scholarship)}
            >
              <h3>{scholarship.name}</h3>
              <p>
                <strong>Provider:</strong> {scholarship.provider}
              </p>
              <p>
                <strong>Amount:</strong> {scholarship.amount}
              </p>
              <p>
                <strong>Deadline:</strong>{' '}
                {scholarship.deadline
                  ? new Date(scholarship.deadline).toLocaleDateString()
                  : 'N/A'}
              </p>
              <p>
                <strong>Target Group:</strong> {scholarship.target_group}
              </p>
            </div>
          ))
        )}
      </section>

      {selectedScholarship && (
        <div className="scholarship-modal">
          <div className="scholarship-modal-content">
            <button
              className="close-btn"
              onClick={() => setSelectedScholarship(null)}
            >
              ×
            </button>
            <h2>{selectedScholarship.name}</h2>
            <p>
              <strong>Provider:</strong> {selectedScholarship.provider}
            </p>
            <p>
              <strong>Amount:</strong> {selectedScholarship.amount}
            </p>
            <p>
              <strong>Eligibility:</strong> {selectedScholarship.eligibility}
            </p>
            <p>
              <strong>Deadline:</strong>{' '}
              {selectedScholarship.deadline
                ? new Date(selectedScholarship.deadline).toLocaleDateString()
                : 'N/A'}
            </p>
            <p>
              <strong>Target Group:</strong>{' '}
              {selectedScholarship.target_group}
            </p>
            <p>
              <a
                href={selectedScholarship.application_link}
                target="_blank"
                rel="noopener noreferrer"
                className="apply-link"
              >
                Apply Now
              </a>
            </p>
          </div>
        </div>
      )}
    </div>
  );
}

export default Scholarships;
