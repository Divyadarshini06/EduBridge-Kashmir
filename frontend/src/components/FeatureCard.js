import React from 'react';
import './FeatureCard.css';

function FeatureCard({ icon, title, description, link }) {
  return (
    <div className="feature-card">
      <div className="feature-icon">{icon}</div>
      <h3>{title}</h3>
      <p>{description}</p>
      {link && <a href={link} className="feature-link">Learn More</a>}
    </div>
  );
}

export default FeatureCard;
