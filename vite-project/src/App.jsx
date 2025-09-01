// App.jsx
import React, { useState, useEffect } from 'react';
import './index.css';

const App = () => {
  const [isNavOpen, setIsNavOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  const toggleNav = () => {
    setIsNavOpen(!isNavOpen);
  };

  const closeNav = () => {
    setIsNavOpen(false);
  };

  useEffect(() => {
    const handleScroll = () => {
      const sections = ['home', 'classes', 'teachers', 'schedule', 'contact'];
      const scrollPosition = window.scrollY + 100;

      for (const section of sections) {
        const element = document.getElementById(section);
        if (element && scrollPosition >= element.offsetTop) {
          setActiveSection(section);
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="App">
      {/* Navigation */}
      <nav className="navbar">
        <div className="nav-container">
          <div className="logo">
            <span className="logo-icon">🌸</span>
            <h1>Serenity Yoga</h1>
          </div>
          <div className={`nav-menu ${isNavOpen ? 'active' : ''}`}>
            <div className="nav-item" onClick={closeNav}>
              <a href="#home" className={activeSection === 'home' ? 'active' : ''}>Home</a>
            </div>
            <div className="nav-item" onClick={closeNav}>
              <a href="#classes" className={activeSection === 'classes' ? 'active' : ''}>Classes</a>
            </div>
            <div className="nav-item" onClick={closeNav}>
              <a href="#teachers" className={activeSection === 'teachers' ? 'active' : ''}>Teachers</a>
            </div>
            <div className="nav-item" onClick={closeNav}>
              <a href="#schedule" className={activeSection === 'schedule' ? 'active' : ''}>Schedule</a>
            </div>
            <div className="nav-item" onClick={closeNav}>
              <a href="#contact" className={activeSection === 'contact' ? 'active' : ''}>Contact</a>
            </div>
          </div>
          <div className={`nav-toggle ${isNavOpen ? 'active' : ''}`} onClick={toggleNav}>
            <span className="bar"></span>
            <span className="bar"></span>
            <span className="bar"></span>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section id="home" className="hero">
        <div className="hero-background">
          <div className="floating-elements">
            <div className="floating-element element-1">☮️</div>
            <div className="floating-element element-2">🌿</div>
            <div className="floating-element element-3">✨</div>
            <div className="floating-element element-4">🌺</div>
          </div>
        </div>
        <div className="hero-content">
          <h2>Find Your Inner <span className="highlight">Peace</span></h2>
          <p>Join our community and transform your life through the ancient practice of yoga</p>
          <button className="cta-button">Start Your Journey Today</button>
        </div>
        <div className="scroll-indicator">
          <div className="scroll-line"></div>
          <span>Scroll Down</span>
        </div>
      </section>

      {/* Classes Section */}
      <section id="classes" className="classes">
        <div className="section-header">
          <h2>Our Classes</h2>
          <p>Discover the perfect practice for your journey</p>
        </div>
        <div className="class-cards">
          <div className="class-card">
            <div className="card-inner">
              <div className="card-front">
                <div className="class-icon">🌅</div>
                <h3>Hatha Yoga</h3>
                <p>Traditional practice focusing on postures and breathing</p>
              </div>
              <div className="card-back">
                <h4>Benefits</h4>
                <ul>
                  <li>Improves flexibility</li>
                  <li>Reduces stress</li>
                  <li>Increases vitality</li>
                </ul>
                <button className="card-button">Learn More</button>
              </div>
            </div>
          </div>
          <div className="class-card">
            <div className="card-inner">
              <div className="card-front">
                <div className="class-icon">🔥</div>
                <h3>Vinyasa Flow</h3>
                <p>Dynamic practice linking breath with movement</p>
              </div>
              <div className="card-back">
                <h4>Benefits</h4>
                <ul>
                  <li>Builds strength</li>
                  <li>Enhances cardiovascular health</li>
                  <li>Boosts energy</li>
                </ul>
                <button className="card-button">Learn More</button>
              </div>
            </div>
          </div>
          <div className="class-card">
            <div className="card-inner">
              <div className="card-front">
                <div className="class-icon">🌙</div>
                <h3>Yin Yoga</h3>
                <p>Slow-paced style with longer pose holds</p>
              </div>
              <div className="card-back">
                <h4>Benefits</h4>
                <ul>
                  <li>Calms the mind</li>
                  <li>Increases circulation</li>
                  <li>Releases fascia</li>
                </ul>
                <button className="card-button">Learn More</button>
              </div>
            </div>
          </div>
          <div className="class-card">
            <div className="card-inner">
              <div className="card-front">
                <div className="class-icon">👶</div>
                <h3>Prenatal Yoga</h3>
                <p>Specialized practice for expectant mothers</p>
              </div>
              <div className="card-back">
                <h4>Benefits</h4>
                <ul>
                  <li>Eases pregnancy discomfort</li>
                  <li>Prepares body for birth</li>
                  <li>Connects with baby</li>
                </ul>
                <button className="card-button">Learn More</button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Teachers Section */}
      <section id="teachers" className="teachers">
        <div className="section-header">
          <h2>Meet Our Teachers</h2>
          <p>Experienced guides for your yoga journey</p>
        </div>
        <div className="teacher-profiles">
          <div className="teacher-card">
            <div className="teacher-img-container">
              <div className="teacher-img" style={{backgroundImage: 'url(https://images.unsplash.com/photo-1544005313-94ddf0286df2?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=80)'}}></div>
              <div className="teacher-social">
                <span>📱</span>
                <span>📷</span>
                <span>👥</span>
              </div>
            </div>
            <h3>Sophia Williams</h3>
            <p className="teacher-specialty">Hatha & Yin Specialist</p>
            <p className="teacher-bio">With over 10 years of experience, Sophia brings patience and wisdom to each class.</p>
          </div>
          <div className="teacher-card">
            <div className="teacher-img-container">
              <div className="teacher-img" style={{backgroundImage: 'url(https://images.unsplash.com/photo-1566492031773-4f4e44671d66?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=80)'}}></div>
              <div className="teacher-social">
                <span>📱</span>
                <span>📷</span>
                <span>👥</span>
              </div>
            </div>
            <h3>James Anderson</h3>
            <p className="teacher-specialty">Vinyasa Flow Expert</p>
            <p className="teacher-bio">James's dynamic classes will challenge you while helping you find your flow.</p>
          </div>
          <div className="teacher-card">
            <div className="teacher-img-container">
              <div className="teacher-img" style={{backgroundImage: 'url(https://images.unsplash.com/photo-1580489944761-15a19d654956?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=80)'}}></div>
              <div className="teacher-social">
                <span>📱</span>
                <span>📷</span>
                <span>👥</span>
              </div>
            </div>
            <h3>Maya Patel</h3>
            <p className="teacher-specialty">Meditation & Mindfulness</p>
            <p className="teacher-bio">Maya specializes in helping students find inner peace through meditation practices.</p>
          </div>
        </div>
      </section>

      {/* Schedule Section */}
      <section id="schedule" className="schedule">
        <div className="section-header">
          <h2>Class Schedule</h2>
          <p>Find the perfect time for your practice</p>
        </div>
        <div className="schedule-container">
          <div className="schedule-tabs">
            <button className="tab-button active">Weekly</button>
            <button className="tab-button">Weekend</button>
            <button className="tab-button">Workshops</button>
          </div>
          <div className="schedule-table">
            <div className="schedule-row header">
              <div className="schedule-cell">Time</div>
              <div className="schedule-cell">Monday</div>
              <div className="schedule-cell">Tuesday</div>
              <div className="schedule-cell">Wednesday</div>
              <div className="schedule-cell">Thursday</div>
              <div className="schedule-cell">Friday</div>
              <div className="schedule-cell">Saturday</div>
            </div>
            <div className="schedule-row">
              <div className="schedule-cell">6:00 AM</div>
              <div className="schedule-cell"><span className="class-tag hatha">Hatha</span></div>
              <div className="schedule-cell">-</div>
              <div className="schedule-cell"><span className="class-tag hatha">Hatha</span></div>
              <div className="schedule-cell">-</div>
              <div className="schedule-cell"><span className="class-tag hatha">Hatha</span></div>
              <div className="schedule-cell"><span className="class-tag meditation">Meditation</span></div>
            </div>
            <div className="schedule-row">
              <div className="schedule-cell">9:00 AM</div>
              <div className="schedule-cell"><span className="class-tag vinyasa">Vinyasa</span></div>
              <div className="schedule-cell"><span className="class-tag prenatal">Prenatal</span></div>
              <div className="schedule-cell"><span className="class-tag vinyasa">Vinyasa</span></div>
              <div className="schedule-cell"><span className="class-tag prenatal">Prenatal</span></div>
              <div className="schedule-cell"><span className="class-tag vinyasa">Vinyasa</span></div>
              <div className="schedule-cell"><span className="class-tag vinyasa">Vinyasa</span></div>
            </div>
            <div className="schedule-row highlight">
              <div className="schedule-cell">5:30 PM</div>
              <div className="schedule-cell"><span className="class-tag vinyasa">Vinyasa</span></div>
              <div className="schedule-cell"><span className="class-tag yin">Yin</span></div>
              <div className="schedule-cell"><span className="class-tag vinyasa">Vinyasa</span></div>
              <div className="schedule-cell"><span className="class-tag yin">Yin</span></div>
              <div className="schedule-cell"><span className="class-tag vinyasa">Vinyasa</span></div>
              <div className="schedule-cell">-</div>
            </div>
            <div className="schedule-row">
              <div className="schedule-cell">7:00 PM</div>
              <div className="schedule-cell"><span className="class-tag meditation">Meditation</span></div>
              <div className="schedule-cell">-</div>
              <div className="schedule-cell"><span className="class-tag meditation">Meditation</span></div>
              <div className="schedule-cell">-</div>
              <div className="schedule-cell"><span className="class-tag meditation">Meditation</span></div>
              <div className="schedule-cell">-</div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="testimonials">
        <div className="section-header">
          <h2>What Our Students Say</h2>
          <p>Join our community of happy yogis</p>
        </div>
        <div className="testimonial-cards">
          <div className="testimonial-card">
            <div className="testimonial-content">
              <div className="quote-icon">❝</div>
              <p>Serenity Yoga has transformed my life. The teachers are incredible and the community is so supportive.</p>
              <div className="testimonial-author">
                <div className="author-avatar" style={{backgroundImage: 'url(https://images.unsplash.com/photo-1494790108377-be9c29b29330?ixlib=rb-1.2.1&auto=format&fit=crop&w=100&q=80)'}}></div>
                <div className="author-details">
                  <h4>Sarah Johnson</h4>
                  <p>Student for 3 years</p>
                </div>
              </div>
            </div>
          </div>
          <div className="testimonial-card">
            <div className="testimonial-content">
              <div className="quote-icon">❝</div>
              <p>I've tried many studios, but Serenity Yoga stands out with its authentic approach and beautiful space.</p>
              <div className="testimonial-author">
                <div className="author-avatar" style={{backgroundImage: 'url(https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-1.2.1&auto=format&fit=crop&w=100&q=80)'}}></div>
                <div className="author-details">
                  <h4>Michael Chen</h4>
                  <p>Student for 2 years</p>
                </div>
              </div>
            </div>
          </div>
          <div className="testimonial-card">
            <div className="testimonial-content">
              <div className="quote-icon">❝</div>
              <p>The prenatal classes were a lifesaver during my pregnancy. I felt strong, supported, and prepared for birth.</p>
              <div className="testimonial-author">
                <div className="author-avatar" style={{backgroundImage: 'url(https://images.unsplash.com/photo-1544005313-94ddf0286df2?ixlib=rb-1.2.1&auto=format&fit=crop&w=100&q=80)'}}></div>
                <div className="author-details">
                  <h4>Jessica Miller</h4>
                  <p>Student for 1 year</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="contact">
        <div className="section-header">
          <h2>Contact Us</h2>
          <p>We'd love to hear from you</p>
        </div>
        <div className="contact-content">
          <div className="contact-info">
            <div className="info-item">
              <span className="info-icon">📍</span>
              <div>
                <h4>Visit Us</h4>
                <p>123 Peace Street, Tranquil City, TC 12345</p>
              </div>
            </div>
            <div className="info-item">
              <span className="info-icon">📞</span>
              <div>
                <h4>Call Us</h4>
                <p>(555) 123-4567</p>
              </div>
            </div>
            <div className="info-item">
              <span className="info-icon">✉️</span>
              <div>
                <h4>Email Us</h4>
                <p>info@serenityyoga.com</p>
              </div>
            </div>
            <div className="info-item">
              <span className="info-icon">🕒</span>
              <div>
                <h4>Opening Hours</h4>
                <p>Monday - Friday: 6am - 9pm</p>
                <p>Saturday - Sunday: 8am - 6pm</p>
              </div>
            </div>
          </div>
          <form className="contact-form">
            <h3>Send us a Message</h3>
            <div className="form-group">
              <input type="text" placeholder="Your Name" required />
              <input type="email" placeholder="Your Email" required />
            </div>
            <input type="text" placeholder="Subject" />
            <textarea placeholder="Your Message" rows="5"></textarea>
            <button type="submit" className="submit-button">Send Message</button>
          </form>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="footer-content">
          <div className="footer-section">
            <div className="logo">
              <span className="logo-icon">🌸</span>
              <h2>Serenity Yoga</h2>
            </div>
            <p>Find your inner peace and transform your life through the practice of yoga.</p>
            <div className="social-icons">
              <span>📱</span>
              <span>📷</span>
              <span>👥</span>
              <span>📌</span>
            </div>
          </div>
          <div className="footer-section">
            <h3>Quick Links</h3>
            <ul>
              <li><a href="#home">Home</a></li>
              <li><a href="#classes">Classes</a></li>
              <li><a href="#teachers">Teachers</a></li>
              <li><a href="#schedule">Schedule</a></li>
              <li><a href="#contact">Contact</a></li>
            </ul>
          </div>
          <div className="footer-section">
            <h3>Classes</h3>
            <ul>
              <li><a href="#">Hatha Yoga</a></li>
              <li><a href="#">Vinyasa Flow</a></li>
              <li><a href="#">Yin Yoga</a></li>
              <li><a href="#">Prenatal Yoga</a></li>
              <li><a href="#">Meditation</a></li>
            </ul>
          </div>
          <div className="footer-section">
            <h3>Newsletter</h3>
            <p>Subscribe to get updates on new classes and events</p>
            <div className="newsletter-form">
              <input type="email" placeholder="Your Email" />
              <button>Subscribe</button>
            </div>
          </div>
        </div>
        <div className="footer-bottom">
          <p>&copy; 2023 Serenity Yoga Studio. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
};

export default App;