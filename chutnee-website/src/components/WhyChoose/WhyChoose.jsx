import React from 'react';
import './WhyChoose.css';

const WhyChoose = () => {
  return (
    <section className="why-choose-section">
      <div className="container why-choose-container">
        <div className="why-choose-image">
          <img src="/assets/why-choose.png" alt="Chutnee Drinks" />
        </div>
        <div className="why-choose-content">
          <h2>WHY CHOOSE CHUTNEE</h2>
          <h3>Fresh Flavours. Authentic Vibes.</h3>
          <p>
            Discover bold, South Asian-inspired cuisine in the heart of
            Southall. From indulgent halal breakfasts to refined fusion
            plates, Chutnée blends tradition with modern flair — all served
            in a vibrant, welcoming space.
          </p>
          <div className="why-choose-stats">
            <div className="stat-item">
              <span>100%</span>
              <p>Locally Sourced Ingredients</p>
            </div>
            <div className="stat-item">
              <span>98%</span>
              <p>Friendly, Attentive Service</p>
            </div>
            <div className="stat-item">
              <span>99%</span>
              <p>Perfect for Social Gatherings</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhyChoose;