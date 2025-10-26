import React from 'react';
import './Offer.css';

const offerItems = [
  { name: 'BREAKFAST', img: '/assets/breakfast.png' },
  { name: 'STREET FOOD', img: '/assets/street-food.png' },
  { name: 'DESSERTS', img: '/assets/desserts.png' },
  { name: 'CHAII', img: '/assets/chaii.png' },
  { name: 'HOT DRINKS', img: '/assets/hot-drinks.png' },
  { name: 'COLD DRINKS', img: '/assets/cold-drinks.png' },
];

const Offer = () => {
  return (
    <section id="offer" className="offer-section">
      <div className="container">
        <h2>WHAT WE OFFER</h2>
        <div className="offer-grid">
          {offerItems.map((item) => (
            <div className="offer-item" key={item.name}>
              <div className="offer-item-image">
                <img src={item.img} alt={item.name} />
              </div>
              <h3>{item.name}</h3>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Offer;