import React from 'react';
import './Hero.css';

const Hero = () => {
  return (
    <section id="home" className="hero" aria-label="Hero">
      {/* Background image and overlay */}
      <div className="hero-background" aria-hidden="true">
        <img
          src="/images/cleaning02.png"
          alt="Clean workspace after professional cleaning"
          className="hero-bg-image"
          loading="eager"
          decoding="async"
        />
        <div className="hero-overlay" />
      </div>

      {/* Foreground content */}
      <div className="hero-content">
        <div className="hero-text">
          <h1 className="hero-headline">
            Sparkling Clean Spaces with <span className="company-name">CleanUp+</span>
          </h1>
          <p className="hero-description">
            We provide top-notch cleaning services for homes and offices,
            ensuring a spotless and healthy environment for your space.
          </p>
          <div className="hero-buttons">
            <button className="btn btn-primary">Book Your Cleaning</button>
            <button className="btn btn-secondary">Watch Demo</button>
          </div>
          <div className="hero-social-proof">
            <div className="rating">
              <span className="stars">★★★★★</span>
              <span className="review-count">500+ Reviews</span>
            </div>
            <div className="clients">
              <span className="client-count">150+ Happy Clients</span>
            </div>
          </div>
        </div>
        <div className="hero-features">
          <span className="feature-tag">100% Satisfaction</span>
          <span className="feature-tag">Flexible Scheduling</span>
          <span className="feature-tag">Trusted Professionals</span>
        </div>
      </div>
    </section>
  );
};

export default Hero;
