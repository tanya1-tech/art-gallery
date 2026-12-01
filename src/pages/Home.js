import React from 'react';
import './Home.css';

const artworks = [
  { id: 1, title: 'Sunset Dreams', artist: 'Jane Doe', emoji: '🌅' },
  { id: 2, title: 'Ocean Whispers', artist: 'John Smith', emoji: '🌊' },
  { id: 3, title: 'Mountain Mist', artist: 'Alice Brown', emoji: '🏔️' },
  { id: 4, title: 'Forest Secrets', artist: 'Bob Wilson', emoji: '🌲' },
  { id: 5, title: 'City Lights', artist: 'Emma Davis', emoji: '🌃' },
  { id: 6, title: 'Floral Beauty', artist: 'Chris Lee', emoji: '🌸' },
];

const Home = () => {
  return (
    <div className="home">
      <section className="hero">
        <h1>Welcome to the Art Gallery</h1>
        <p>Discover beautiful artworks from talented artists</p>
      </section>
      <section className="gallery">
        <h2>Featured Artworks</h2>
        <div className="grid">
          {artworks.map((art) => (
            <div key={art.id} className="card">
              <div className="art-image">{art.emoji}</div>
              <h3>{art.title}</h3>
              <p>By {art.artist}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default Home;