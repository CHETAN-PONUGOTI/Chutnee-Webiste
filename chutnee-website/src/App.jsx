import React from 'react';
import Navbar from './components/Navbar/Navbar';
import Hero from './components/Hero/Hero';
import About from './components/About/About';
import Offer from './components/Offer/Offer';
import WhyChoose from './components/WhyChoose/WhyChoose';
import BestSellers from './components/BestSellers/BestSellers';
import Reserve from './components/Reserve/Reserve';
import PopularDishes from './components/PopularDishes/PopularDishes';
import Testimonials from './components/Testimonials/Testimonials';
import Reels from './components/Reels/Reels';
import Socials from './components/Socials/Socials';
import Gallery from './components/Gallery/Gallery';
import Footer from './components/Footer/Footer';

function App() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <About />
        <Offer />
        <WhyChoose />
        <BestSellers />
        <Reserve />
        <PopularDishes />
        <Testimonials />
        <Reels />
        <Socials />
        <Gallery />
      </main>
      <Footer />
    </>
  );
}

export default App;