import React from 'react';
import './Testimonials.css';

const Testimonials = () => {
  return (
    <section className="testimonials-section">
      <div className="container">
        <h2>ABOUT US, LOVE ABOUT US</h2>
        <div className="testimonials-grid">
          <div className="testimonial-card">
            <div className="stars">★★★★★</div>
            <p>"NuR Cafe brings Arabian warmth to Manchester with hearty breakfasts, French-inspired pastries, and halal dishes crafted with care. A luxurious experience awaits, whether for coffee or a full meal."</p>
            <span>- Anu Ajit</span>
          </div>
          <div className="testimonial-image">
            <img src="/assets/testimonial-2.png" alt="Testimonial food" />
          </div>
          <div className="testimonial-card">
            <div className="stars">★★★★★</div>
            <p>"NuR Cafe brings Arabian warmth to Manchester with hearty breakfasts, French-inspired pastries, and halal dishes crafted with care. A luxurious experience awaits, whether for coffee or a full meal."</p>
            <span>- Anu Ajit</span>
          </div>
          <div className="testimonial-image">
            <img src="/assets/testimonial-1.png" alt="Chutnee Owners" />
          </div>
          <div className="testimonial-card">
            <div className="stars">★★★★★</div>
            <p>"NuR Cafe brings Arabian warmth to Manchester with hearty breakfasts, French-inspired pastries, and halal dishes crafted with care. A luxurious experience awaits, whether for coffee or a full meal."</p>
            <span>- Anu Ajit</span>
          </div>
           <div className="testimonial-image">
            <img src="/assets/testimonial-3.png" alt="Testimonial interior" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;