import React from 'react';
import './Gallery.css';

const images = [
  { img: '/assets/gallery-1.jpg', alt: 'Drinks' },
  { img: '/assets/gallery-2.jpg', alt: 'Dessert' },
  { img: '/assets/gallery-3.jpg', alt: 'Chaat dish' },
  { img: '/assets/gallery-4.jpg', alt: 'Chutney selection' },
];

const Gallery = () => {
  return (
    <section className="gallery-section">
      <div className="container">
        <h2>OUR GALLERY</h2>
        <div className="gallery-grid">
          {images.map((image, index) => (
            <div className="gallery-item" key={index}>
              <img src={image.img} alt={image.alt} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Gallery;