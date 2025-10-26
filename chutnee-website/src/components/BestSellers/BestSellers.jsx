import React from 'react';
import './BestSellers.css';

const BestSellers = () => {
  return (
    <section className="bestsellers-section">
      <div className="container">
        <h2>BEST SELLERS</h2>
        <div className="bestsellers-carousel">
          <div className="bestseller-item">
            <img src="/assets/bestseller-1.png" alt="Burger" />
          </div>
          <div className="bestseller-item main">
            <img src="/assets/bestseller-2.png" alt="Cold Coffee" />
            <h3>COLD COFFEE</h3>
          </div>
          <div className="bestseller-item">
            <img src="/assets/bestseller-3.png" alt="Chocolate Cake" />
          </div>
        </div>
        <div className="bestsellers-action">
          <a href="#menu" className="btn btn-white">VIEW MENU</a>
        </div>
      </div>
    </section>
  );
};

export default BestSellers;