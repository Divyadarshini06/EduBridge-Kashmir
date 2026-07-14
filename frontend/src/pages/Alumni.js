// add imports
import React, { useEffect, useState } from 'react';
import './Alumni.css';

function Alumni() {
  const [stories, setStories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [info, setInfo] = useState('');
  const [search, setSearch] = useState('');
  const [selectedAlumni, setSelectedAlumni] = useState(null);

  useEffect(() => {
    fetch('/api/chat', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        message: 'Write a professional, inspiring introduction for an Alumni Success Stories page for Kashmiri students, highlighting mentorship and real-world success.',
        language: 'english'
      })
    })
      .then(res => res.json())
      .then(data => setInfo(data.response || ''));

    fetch('/api/alumni-stories')
      .then(res => res.json())
      .then(data => {
        if (data.stories && data.stories.length > 0) {
          setStories(data.stories);
        } else {
          setStories(mockAlumni);
        }
        setLoading(false);
      })
      .catch(() => {
        setStories(mockAlumni);
        setLoading(false);
      });
  }, []);

  // Mock alumni data
  const mockAlumni = [
    {
      id: 1,
      name: 'Aqsa Rashid',
      college: 'University of Kashmir',
      course: 'Computer Science Engineering',
      current_position: 'Software Engineer at TCS',
      image_url: 'https://randomuser.me/api/portraits/women/65.jpg',
      story: 'Aqsa overcame early challenges in accessing modern tech resources in Kashmir and is now working with TCS, inspiring local students to dream big.',
    },
    {
      id: 2,
      name: 'Owais Ahmad',
      college: 'Islamic University of Science and Technology',
      course: 'Mechanical Engineering',
      current_position: 'Product Designer at Tata Motors',
      image_url: 'https://randomuser.me/api/portraits/men/71.jpg',
      story: 'From Pulwama to Pune — Owais followed his passion for design and innovation, now contributing to Tata’s electric vehicle revolution.',
    },
    {
      id: 3,
      name: 'Insha Bashir',
      college: 'National Institute of Technology, Srinagar',
      course: 'Electrical Engineering',
      current_position: 'Research Associate at IIT Delhi',
      image_url: 'https://randomuser.me/api/portraits/women/72.jpg',
      story: 'Insha’s success story reflects resilience — she is now conducting research on sustainable energy solutions for remote Himalayan regions.',
    },
  ];

  const filteredStories = stories.filter(story =>
    story.name.toLowerCase().includes(search.toLowerCase()) ||
    story.college.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="alumni-page">
      <header className="alumni-header">
        <h2>Alumni Success Stories</h2>
        <p>Discover the journeys of Kashmiri achievers who inspire the next generation.</p>
      </header>

      <section className="alumni-info">
        {info && <div className="alumni-intro">{info}</div>}
      </section>

      <div className="alumni-search">
        <input
          type="text"
          placeholder="Search by name or college..."
          value={search}
          onChange={e => setSearch(e.target.value)}
        />
      </div>

      <section className="alumni-list">
        {loading ? (
          <div className="alumni-loading">Finding inspiring alumni stories for you...</div>
        ) : filteredStories.length === 0 ? (
          <div className="alumni-empty">No alumni found.</div>
        ) : (
          filteredStories.map(story => (
            <div
              className="alumni-card"
              key={story.id}
              onClick={() => setSelectedAlumni(story)}
            >
              {story.image_url && (
                <img src={story.image_url} alt={story.name} className="alumni-img" />
              )}
              <h3>{story.name}</h3>
              <p><strong>College:</strong> {story.college}</p>
              <p><strong>Course:</strong> {story.course}</p>
              <p><strong>Current Position:</strong> {story.current_position}</p>
            </div>
          ))
        )}
      </section>

      {selectedAlumni && (
        <div className="alumni-modal">
          <div className="alumni-modal-content">
            <button className="close-btn" onClick={() => setSelectedAlumni(null)}>×</button>
            <h2>{selectedAlumni.name}</h2>
            <p><strong>College:</strong> {selectedAlumni.college}</p>
            <p><strong>Course:</strong> {selectedAlumni.course}</p>
            <p><strong>Position:</strong> {selectedAlumni.current_position}</p>
            <p className="alumni-story">{selectedAlumni.story}</p>
          </div>
        </div>
      )}
    </div>
  );
}

export default Alumni;
