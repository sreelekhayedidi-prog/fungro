import React from 'react';
import { Link } from 'react-router-dom';
import { Zap, Instagram, Twitter, Linkedin, Github } from 'lucide-react';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-brand">
            <Link to="/" className="logo">
              <Zap className="logo-icon" fill="currentColor" />
              <span>Funngro</span>
            </Link>
            <p className="footer-desc">
              Empowering the next generation to earn, learn, and grow through meaningful work opportunities and skill development.
            </p>
            <div className="social-links">
              <a href="#"><Instagram size={20} /></a>
              <a href="#"><Twitter size={20} /></a>
              <a href="#"><Linkedin size={20} /></a>
              <a href="#"><Github size={20} /></a>
            </div>
          </div>

          <div className="footer-links">
            <h4>Platform</h4>
            <ul>
              <li><Link to="/teens">For Teens</Link></li>
              <li><Link to="/companies">For Companies</Link></li>
              <li><a href="#">Skill Learning</a></li>
              <li><a href="#">Internships</a></li>
            </ul>
          </div>

          <div className="footer-links">
            <h4>Company</h4>
            <ul>
              <li><a href="#">About Us</a></li>
              <li><a href="#">Careers</a></li>
              <li><a href="#">Press</a></li>
              <li><a href="#">Contact</a></li>
            </ul>
          </div>

          <div className="footer-links">
            <h4>Legal</h4>
            <ul>
              <li><a href="#">Privacy Policy</a></li>
              <li><a href="#">Terms of Service</a></li>
              <li><a href="#">Cookie Policy</a></li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <p>&copy; {new Date().getFullYear()} Funngro. All rights reserved.</p>
          <div className="seo-keywords">
            <span>#internships for students</span>
            <span>#teen jobs</span>
            <span>#skills learning</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
