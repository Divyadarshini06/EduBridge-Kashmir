import React, { useState, useEffect } from 'react';
import FeatureCard from '../components/FeatureCard';
import './Landing.css';

function Landing() {
  const [info, setInfo] = useState('');

  useEffect(() => {
    // Fetch Gemini-generated intro/info for the Landing page
    fetch('/api/chat', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        message: 'Write a professional, welcoming introduction for the landing page of EduBridge Kashmir, highlighting its mission and benefits for students, parents, and mentors.',
        language: 'english'
      })
    })
      .then(res => res.json())
      .then(data => setInfo(data.response || ''));
  }, []);

  return (
    <div className="landing-page">
      <header className="landing-hero">
        <h1>Welcome to EduBridge Kashmir</h1>
        <p className="landing-subtitle">Your gateway to colleges, scholarships, alumni, and more!</p>
        <a href="/register" className="landing-cta">Get Started</a>
      </header>
      <section className="landing-info">
        {info && <div className="landing-intro">{info}</div>}
      </section>
      <section className="landing-features">
        <FeatureCard
          icon={<span role="img" aria-label="Colleges">🎓</span>}
          title="Explore Colleges"
          description="Find detailed information about top colleges in Kashmir, including courses, cutoffs, and facilities."
          link="/colleges"
        />
        <FeatureCard
          icon={<span role="img" aria-label="Scholarships">💰</span>}
          title="Scholarships"
          description="Discover scholarships for students, women, and minorities. Get eligibility, deadlines, and application links."
          link="/scholarships"
        />
        <FeatureCard
          icon={<span role="img" aria-label="Alumni">🌟</span>}
          title="Alumni Success"
          description="Read inspiring stories from successful alumni and learn from their journeys."
          link="/alumni"
        />
        <FeatureCard
          icon={<span role="img" aria-label="AI Chat">🤖</span>}
          title="AI Career Chat"
          description="Get instant career guidance and answers to your questions from our AI assistant."
          link="/aichat"
        />
      </section>
      <section className="landing-about">
        <h2>About EduBridge Kashmir</h2>
        <p>
          EduBridge Kashmir is dedicated to empowering students, parents, and mentors with reliable information and guidance for higher education and career planning. Our platform brings together resources on colleges, scholarships, alumni success, and AI-powered counseling—all tailored for the unique needs of Kashmir.
        </p>
      </section>
    </div>
  );
}

export default Landing;
