import React from 'react';
import './About.css';
import { FaPlayCircle } from 'react-icons/fa';

const About = () => {
  return (
    <section id="about" className="about-section">
      <div className="container about-container">
        <div className="about-content">
          <h2>WHERE TRADITION MEETS INNOVATION IN EVERY BITE.</h2>
          <p>
            Founded by a passionate husband-and-wife duo, Chutnée is London's
            go-to for a bold and refreshing twist on South Asian street food. Our
            dishes are crafted from cherished family recipes using hand-picked
            ingredients, blending authentic flavours with Western finesse.
          </p>
          <p>
            From signature chai to inventive plates paired with our vibrant
            chutneys, every bite is made to surprise and comfort. More than a café,
            our House of Chaii is an experience—where rich teas, soulful food, and
            fusion delights bring the warmth of home to every dish.
          </p>
          <a href="#story" className="btn btn-pink">VIEW ABOUT US</a>
        </div>
        <div className="about-media">
          <img src="/assets/about.png" alt="Making food at Chutnee" />
          <FaPlayCircle className="about-play-icon" />
        </div>
      </div>
    </section>
  );
};

export default About;