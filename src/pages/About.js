import React from 'react';
import './About.css';

const About = () => {
  return (
    <div className="about">
      <section className="about-hero">
        <h1>About Us</h1>
        <p>Our story and passion for art</p>
      </section>
      <section className="about-content">
        <div className="about-text">
          <h2>Who We Are</h2>
          <p>
            Welcome to the Art Gallery, a place where creativity meets passion.
            We are dedicated to showcasing beautiful artworks from talented
            artists around the world. Our mission is to make art accessible
            to everyone and to inspire a deeper appreciation for creativity.
          </p>
          <h2>Our Mission</h2>
          <p>
            We believe that art has the power to transform lives, spark
            conversations, and bring people together. Our carefully curated
            collection features a diverse range of styles and mediums,
            ensuring there's something for every art lover.
          </p>
        </div>
        <div className="about-stats">
          <div className="stat">
            <h3>500+</h3>
            <p>Artworks</p>
          </div>
          <div className="stat">
            <h3>120+</h3>
            <p>Artists</p>
          </div>
          <div className="stat">
            <h3>10k+</h3>
            <p>Visitors</p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;