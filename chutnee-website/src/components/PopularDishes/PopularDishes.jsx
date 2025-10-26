import React, { useRef } from 'react';
import './PopularDishes.css';
import { FaArrowLeft, FaArrowRight } from 'react-icons/fa';

const dishes = [
  { name: 'CHICKEN BURGER', img: '/assets/popular-1.png' },
  { name: 'PANNI POORI', img: '/assets/popular-2.png' },
  { name: 'CHOCOLATE CAKE', img: '/assets/popular-3.png' },
  { name: 'MANGO SHAKE', img: '/assets/popular-4.png' },
  // Add more if needed
];

const PopularDishes = () => {
  const scrollRef = useRef(null);

  const scroll = (direction) => {
    const { current } = scrollRef;
    if (direction === 'left') {
      current.scrollBy({ left: -300, behavior: 'smooth' });
    } else {
      current.scrollBy({ left: 300, behavior: 'smooth' });
    }
  };

  return (
    <section className="popular-section">
      <div className="container">
        <h2>MOST POPULAR DISHES</h2>
        <p className="popular-subtitle">
          Get a taste of what everyone's talking about. These are the Chutnée
          favorites our guests keep coming back for.
        </p>

        <div className="popular-carousel-wrapper">
          <button className="scroll-btn left" onClick={() => scroll('left')}>
            <FaArrowLeft />
          </button>
          
          <div className="popular-carousel" ref={scrollRef}>
            {dishes.map((dish) => (
              <div className="dish-card" key={dish.name}>
                <div className="dish-card-image">
                  <img src={dish.img} alt={dish.name} />
                </div>
                <h3>{dish.name}</h3>
              </div>
            ))}
          </div>

          <button className="scroll-btn right" onClick={() => scroll('right')}>
            <FaArrowRight />
          </button>
        </div>
        
        <div className="popular-action">
          <a href="#menu" className="btn btn-pink">VIEW MENU</a>
        </div>
      </div>
    </section>
  );
};

export default PopularDishes;