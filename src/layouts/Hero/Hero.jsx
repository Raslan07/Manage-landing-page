import React from 'react';
import Button from '../../components/Button/Button';
import illustrationIntro from '../../images/illustration-intro.svg';
import './Hero.css';

const Hero = () => {
  return (
    <section className="hero container">
      <div className="hero-content">
        <h1>Bring everyone together to build better products.</h1>
        <p>
          Manage makes it simple for software teams to plan day-to-day 
          tasks while keeping the larger team goals in view.
        </p>
        <Button variant="primary">Get Started</Button>
      </div>
      <div className="hero-image">
        <img src={illustrationIntro} alt="Charts and statistics illustration" />
      </div>
    </section>
  );
};

export default Hero;
