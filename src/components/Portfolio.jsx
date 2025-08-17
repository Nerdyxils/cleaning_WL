import React from 'react';
import './Portfolio.css';

const Portfolio = () => {
  const portfolioItems = [
    {
      id: 1,
      title: "Kitchen Deep Cleaning",
      description: "Complete kitchen transformation with professional deep cleaning services",
      beforeImage: "/images/cleaning02.png", // Before cleaning image
      afterImage: "/images/cleaning03.jpg",  // After cleaning image
      category: "Residential"
    },
    {
      id: 2,
      title: "Commercial Space Restoration",
      description: "Professional office cleaning and maintenance services",
      beforeImage: "/images/cleaning05.jpg", // Additional cleaning image
      afterImage: "/images/cleaning01.jpg",  // Clean result image
      category: "Commercial"
    }
  ];

  return (
    <section id="portfolio" className="portfolio">
      <div className="container">
        <div className="section-header">
          <h2 className="section-title">Our Work</h2>
          <p className="section-subtitle">
            See the transformation in action with our before and after results
          </p>
        </div>
        
        <div className="portfolio-grid">
          {portfolioItems.map((item) => (
            <div key={item.id} className="portfolio-item">
              <div className="portfolio-header">
                <h3 className="portfolio-title">{item.title}</h3>
                <span className="portfolio-category">{item.category}</span>
              </div>
              
              <div className="before-after-container">
                <div className="image-container before">
                  <img 
                    src={item.beforeImage} 
                    alt={`Before - ${item.title}`}
                    className="portfolio-image"
                  />
                  <div className="image-label">Before</div>
                </div>
                
                <div className="image-container after">
                  <img 
                    src={item.afterImage} 
                    alt={`After - ${item.title}`}
                    className="portfolio-image"
                  />
                  <div className="image-label">After</div>
                </div>
              </div>
              
              <p className="portfolio-description">{item.description}</p>
            </div>
          ))}
        </div>
        
        <div className="portfolio-cta">
          <button className="btn btn-primary">View More Projects</button>
        </div>
      </div>
    </section>
  );
};

export default Portfolio;
