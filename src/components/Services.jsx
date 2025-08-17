import React from 'react';
import './Services.css';

const Services = () => {
  const services = [
    {
      id: 1,
      title: "Residential Cleaning",
      description: "Comprehensive home cleaning services including regular maintenance, deep cleaning, and move-in/out cleaning.",
      features: ["Kitchen & Bathroom", "Living Areas", "Bedrooms", "Hard Floors & Carpets", "Windows & Mirrors"],
      icon: "🏠",
      price: "From $89"
    },
    {
      id: 2,
      title: "Commercial Cleaning",
      description: "Professional office and commercial space cleaning to maintain a healthy work environment.",
      features: ["Office Spaces", "Reception Areas", "Conference Rooms", "Break Rooms", "Restrooms"],
      icon: "🏢",
      price: "From $149"
    },
    {
      id: 3,
      title: "Move-In/Out Cleaning",
      description: "Thorough cleaning for rental properties, ensuring you get your deposit back or move into a spotless home.",
      features: ["Deep Cleaning", "Appliance Cleaning", "Cabinet & Drawer Cleaning", "Wall & Baseboard Cleaning", "Final Inspection"],
      icon: "📦",
      price: "From $199"
    },
    {
      id: 4,
      title: "Deep Cleaning",
      description: "Intensive cleaning service for homes that need extra attention and thorough sanitization.",
      features: ["Behind Appliances", "Inside Cabinets", "Light Fixtures", "Vent Covers", "Detailed Dusting"],
      icon: "✨",
      price: "From $159"
    },
    {
      id: 5,
      title: "Carpet & Upholstery",
      description: "Professional deep cleaning and stain removal for carpets, rugs, and furniture upholstery.",
      features: ["Stain Removal", "Deep Cleaning", "Odor Elimination", "Protective Treatment", "Quick Drying"],
      icon: "🛋️",
      price: "From $79"
    },
    {
      id: 6,
      title: "Window Cleaning",
      description: "Crystal clear windows inside and out, including tracks, sills, and screens.",
      features: ["Interior & Exterior", "Window Tracks", "Window Sills", "Screen Cleaning", "Streak-Free Finish"],
      icon: "🪟",
      price: "From $49"
    },
    {
      id: 7,
      title: "Kitchen Deep Clean",
      description: "Comprehensive kitchen cleaning including appliances, cabinets, and hard-to-reach areas.",
      features: ["Appliance Cleaning", "Cabinet & Drawer Cleaning", "Countertop Sanitization", "Sink & Faucet", "Backsplash Cleaning"],
      icon: "🍳",
      price: "From $99"
    },
    {
      id: 8,
      title: "Bathroom Deep Clean",
      description: "Thorough bathroom sanitization and cleaning for a fresh, hygienic environment.",
      features: ["Shower & Tub", "Toilet Sanitization", "Vanity & Sink", "Tile & Grout", "Mirror & Fixtures"],
      icon: "🚿",
      price: "From $79"
    },
    {
      id: 9,
      title: "Post-Construction",
      description: "Clean up after renovations or construction projects, removing dust and debris.",
      features: ["Dust Removal", "Debris Cleanup", "Surface Cleaning", "Air Duct Cleaning", "Final Polish"],
      icon: "🏗️",
      price: "From $299"
    }
  ];

  return (
    <section id="services" className="services">
      <div className="container">
        <div className="section-header">
          <h2 className="section-title">Our Cleaning Services</h2>
          <p className="section-subtitle">
            Professional cleaning solutions for every space and need
          </p>
        </div>

        <div className="services-grid">
          {services.map((service) => (
            <div key={service.id} className="service-card">
              <div className="service-icon">{service.icon}</div>
              <div className="service-content">
                <h3 className="service-title">{service.title}</h3>
                <p className="service-description">{service.description}</p>
                <div className="service-features">
                  {service.features.map((feature, index) => (
                    <span key={index} className="feature-tag">{feature}</span>
                  ))}
                </div>
                <div className="service-price">{service.price}</div>
              </div>
            </div>
          ))}
        </div>

        <div className="services-cta">
          <p className="cta-text">Don't see the service you need? Contact us for custom solutions!</p>
          <a href="#contact" className="btn btn-primary">Get Custom Quote</a>
        </div>
      </div>
    </section>
  );
};

export default Services;
