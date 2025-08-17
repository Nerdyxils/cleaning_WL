import React from 'react';
import './Testimonials.css';

const Testimonials = () => {
  const testimonials = [
    {
      id: 1,
      name: "Sarah Johnson",
      role: "Homeowner",
      rating: 5,
      text: "CleanUp+ transformed my home! Their attention to detail is incredible. The team was professional, punctual, and left my space spotless. Highly recommend!",
      avatar: "/images/avatar1.jpg" // Placeholder - replace with actual image
    },
    {
      id: 2,
      name: "Michael Chen",
      role: "Office Manager",
      rating: 5,
      text: "We've been using CleanUp+ for our office cleaning for over a year now. Consistent quality, reliable service, and our employees love the clean environment.",
      avatar: "/images/avatar2.jpg" // Placeholder - replace with actual image
    },
    {
      id: 3,
      name: "Lisa Rodriguez",
      role: "Property Manager",
      rating: 5,
      text: "The move-out cleaning service was exceptional. They helped us recover the full security deposit. Professional, thorough, and trustworthy service.",
      avatar: "/images/avatar3.jpg" // Placeholder - replace with actual image
    }
  ];

  const renderStars = (rating) => {
    return "★".repeat(rating) + "☆".repeat(5 - rating);
  };

  return (
    <section id="testimonials" className="testimonials">
      <div className="container">
        <div className="section-header">
          <h2 className="section-title">What Our Clients Say</h2>
          <p className="section-subtitle">
            Don't just take our word for it - hear from our satisfied customers
          </p>
        </div>
        
        <div className="testimonials-grid">
          {testimonials.map((testimonial) => (
            <div key={testimonial.id} className="testimonial-card">
              <div className="testimonial-header">
                <div className="avatar-container">
                  <div className="avatar-placeholder">
                    {/* Replace with actual image: <img src={testimonial.avatar} alt={testimonial.name} /> */}
                    <span className="avatar-text">{testimonial.name.charAt(0)}</span>
                  </div>
                </div>
                <div className="testimonial-info">
                  <h4 className="client-name">{testimonial.name}</h4>
                  <p className="client-role">{testimonial.role}</p>
                </div>
              </div>
              
              <div className="testimonial-rating">
                <span className="stars">{renderStars(testimonial.rating)}</span>
              </div>
              
              <blockquote className="testimonial-text">
                "{testimonial.text}"
              </blockquote>
            </div>
          ))}
        </div>
        
        <div className="testimonials-cta">
          <p className="cta-text">Join hundreds of satisfied customers</p>
          <button className="btn btn-primary">Get Your Free Quote</button>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
