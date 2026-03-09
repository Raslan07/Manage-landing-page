import React from 'react';
import Button from '../../components/Button/Button';
import './CTA.css';

const CTA = () => {
  return (
    <section className="cta">
      <div className="container cta-container">
        <h2>Simplify how your team works today.</h2>
        <Button variant="inverted">Get Started</Button>
      </div>
    </section>
  );
};

export default CTA;
