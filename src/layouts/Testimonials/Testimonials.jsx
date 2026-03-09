import React from 'react';
import Button from '../../components/Button/Button';
import avatarAnisha from '../../images/avatar-anisha.png';
import avatarAli from '../../images/avatar-ali.png';
import avatarRichard from '../../images/avatar-richard.png';
import avatarShanai from '../../images/avatar-shanai.png';
import './Testimonials.css';

const Testimonials = () => {
  const testimonials = [
    {
      id: 1,
      name: 'Anisha Li',
      avatar: avatarAnisha,
      quote: "Manage has supercharged our team's workflow. The ability to maintain visibility on larger milestones at all times keeps everyone motivated."
    },
    {
      id: 2,
      name: 'Ali Bravo',
      avatar: avatarAli,
      quote: "We have been able to cancel so many other subscriptions since using Manage. There is no more cross-channel confusion and everyone is much more focused."
    },
    {
      id: 3,
      name: 'Richard Watts',
      avatar: avatarRichard,
      quote: "Manage allows us to provide structure and process. It keeps us organized and focused. I can't stop recommending them to everyone I talk to!"
    },
    {
      id: 4,
      name: 'Shanai Gough',
      avatar: avatarShanai,
      quote: "Their software allows us to track, manage and collaborate on our projects from anywhere. It keeps the whole team in-sync without being intrusive."
    }
  ];

  return (
    <section className="testimonials">
      <h2>What they've said</h2>
      
      <div className="testimonials-slider">
        <div className="testimonials-track">
          {testimonials.map(t => (
            <div className="testimonial-card" key={t.id}>
              <img src={t.avatar} alt={t.name} className="testimonial-avatar" />
              <h4>{t.name}</h4>
              <p>"{t.quote}"</p>
            </div>
          ))}
          {/* Duplicate cards for infinite scroll illusion if desired, or just standard scroll tracking */}
        </div>
      </div>

      <div className="testimonials-cta">
        <Button variant="primary">Get Started</Button>
      </div>
    </section>
  );
};

export default Testimonials;
