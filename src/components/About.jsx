import React from 'react';
import './About.css';

const About = () => {
  const teamMembers = [
    {
      id: 1,
      name: "Sarah Johnson",
      role: "Founder & CEO",
      description: "With over 15 years in the cleaning industry, Sarah leads our company with passion and expertise.",
      image: "/images/avatar1.jpg" // Placeholder - replace with actual image
    },
    {
      id: 2,
      name: "Michael Chen",
      role: "Operations Manager",
      description: "Michael ensures every cleaning job meets our high standards of quality and customer satisfaction.",
      image: "/images/avatar2.jpg" // Placeholder - replace with actual image
    },
    {
      id: 3,
      name: "Lisa Rodriguez",
      role: "Quality Assurance",
      description: "Lisa oversees our quality control processes to maintain our reputation for excellence.",
      image: "/images/avatar3.jpg" // Placeholder - replace with actual image
    }
  ];

  const values = [
    {
      icon: "✨",
      title: "Excellence",
      description: "We never compromise on quality, ensuring every space we clean meets the highest standards."
    },
    {
      icon: "🤝",
      title: "Trust",
      description: "Building lasting relationships with our clients through reliability and transparency."
    },
    {
      icon: "🌱",
      title: "Sustainability",
      description: "Using eco-friendly products and methods to protect both your space and the environment."
    },
    {
      icon: "⏰",
      title: "Reliability",
      description: "Always on time, always professional, always exceeding expectations."
    }
  ];

  return (
    <section id="about" className="about">
      <div className="container">
        <div className="section-header">
          <h2 className="section-title">About CleanUp+</h2>
          <p className="section-subtitle">
            More than just cleaning - we're your partners in creating healthy, beautiful spaces
          </p>
        </div>

        <div className="about-content">
          {/* Company Story */}
          <div className="company-story">
            <div className="story-text">
              <h3>Our Story</h3>
              <p>
                Founded in 2018, CleanUp+ began with a simple mission: to provide exceptional 
                cleaning services that make a real difference in people's lives. What started as 
                a small team of dedicated professionals has grown into a trusted name in residential 
                and commercial cleaning.
              </p>
              <p>
                We believe that a clean space is more than just visually appealing—it's essential 
                for health, productivity, and peace of mind. That's why we approach every job with 
                the same level of care and attention to detail, whether it's a small apartment or 
                a large office building.
              </p>
            </div>
            <div className="story-stats">
              <div className="stat-item">
                <span className="stat-number">5+</span>
                <span className="stat-label">Years Experience</span>
              </div>
              <div className="stat-item">
                <span className="stat-number">500+</span>
                <span className="stat-label">Happy Clients</span>
              </div>
              <div className="stat-item">
                <span className="stat-number">100%</span>
                <span className="stat-label">Satisfaction Rate</span>
              </div>
            </div>
          </div>

          {/* Company Values */}
          <div className="company-values">
            <h3>Our Values</h3>
            <div className="values-grid">
              {values.map((value, index) => (
                <div key={index} className="value-card">
                  <div className="value-icon">{value.icon}</div>
                  <h4>{value.title}</h4>
                  <p>{value.description}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Team Section */}
          <div className="team-section">
            <h3>Meet Our Leadership Team</h3>
            <div className="team-grid">
              {teamMembers.map((member) => (
                <div key={member.id} className="team-card">
                  <div className="team-avatar">
                    <div className="avatar-placeholder">
                      {/* Replace with actual image: <img src={member.image} alt={member.name} /> */}
                      <span className="avatar-text">{member.name.charAt(0)}</span>
                    </div>
                  </div>
                  <h4 className="team-name">{member.name}</h4>
                  <p className="team-role">{member.role}</p>
                  <p className="team-description">{member.description}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Why Choose Us */}
          <div className="why-choose">
            <h3>Why Choose CleanUp+?</h3>
            <div className="reasons-grid">
              <div className="reason-item">
                <div className="reason-icon">🔒</div>
                <div className="reason-content">
                  <h4>Fully Insured & Bonded</h4>
                  <p>Your property and peace of mind are protected with comprehensive insurance coverage.</p>
                </div>
              </div>
              <div className="reason-item">
                <div className="reason-icon">👥</div>
                <div className="reason-content">
                  <h4>Background-Checked Staff</h4>
                  <p>Every team member undergoes thorough background checks and professional training.</p>
                </div>
              </div>
              <div className="reason-item">
                <div className="reason-icon">🌿</div>
                <div className="reason-content">
                  <h4>Eco-Friendly Products</h4>
                  <p>We use environmentally safe cleaning products that are effective and gentle on surfaces.</p>
                </div>
              </div>
              <div className="reason-item">
                <div className="reason-icon">📱</div>
                <div className="reason-content">
                  <h4>Easy Scheduling</h4>
                  <p>Book, reschedule, or communicate with our team through our convenient online platform.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
