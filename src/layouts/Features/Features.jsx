import React from 'react';
import './Features.css';

const Features = () => {
  const featuresList = [
    {
      id: '01',
      title: 'Track company-wide progress',
      description: 'See how your day-to-day tasks fit into the wider vision. Go from tracking progress at the milestone level all the way done to the smallest of details. Never lose sight of the bigger picture again.'
    },
    {
      id: '02',
      title: 'Advanced built-in reports',
      description: 'Set internal delivery estimates and track progress toward company goals. Our customisable dashboard helps you build out the reports you need to keep key stakeholders informed.'
    },
    {
      id: '03',
      title: 'Everything you need in one place',
      description: 'Stop jumping from one service to another to communicate, store files, track tasks and share documents. Manage offers an all-in-one team productivity solution.'
    }
  ];

  return (
    <section className="features container">
      <div className="features-intro">
        <h2>What's different about Manage?</h2>
        <p>
          Manage provides all the functionality your team needs, without 
          the complexity. Our software is tailor-made for modern digital 
          product teams. 
        </p>
      </div>

      <div className="features-list">
        {featuresList.map(feature => (
          <div className="feature-item" key={feature.id}>
            <div className="feature-header">
              <span className="feature-number">{feature.id}</span>
              <h3>{feature.title}</h3>
            </div>
            <p className="feature-description">{feature.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Features;
