import React from 'react';
import { Users, Lightbulb, TrendingUp, ShieldCheck, Mail, ArrowRight, Star } from 'lucide-react';
import './CompanyPage.css';

const CompanyPage = () => {
  const features = [
    { title: 'Fresh Perspective', icon: <Lightbulb size={24} />, desc: 'Get creative ideas from digital natives who understand modern trends.' },
    { title: 'Cost Effective', icon: <TrendingUp size={24} />, desc: 'Scale your operations with talent that fits your project budget.' },
    { title: 'Social Impact', icon: <Users size={24} />, desc: 'Contribute to the future workforce by providing first-hand experience.' },
    { title: 'Verified Profiles', icon: <ShieldCheck size={24} />, desc: 'Every teen on Funngro is vetted and ready to deliver quality work.' },
  ];

  return (
    <div className="company-page">
      {/* Hero Section */}
      <section className="hero-section company-hero">
        <div className="container hero-grid">
          <div className="hero-content">
            <span className="badge badge-success">For Progressive Brands</span>
            <h1>Hire the Next Gen: <span className="highlight">Scale with Teen Talent</span></h1>
            <p className="hero-lead">
              Access a workforce of 1,000,000+ talented students ready to help your business grow through <strong>internships for students</strong> and micro-tasks.
            </p>
            <div className="hero-btns">
              <button className="btn btn-primary btn-lg">Hire Now <ArrowRight size={20} /></button>
              <button className="btn btn-outline btn-lg">Schedule Demo</button>
            </div>
          </div>
          <div className="hero-visual">
            <div className="company-abstract glass">
               <div className="brand-logos">
                  <div className="logo-bubble"></div>
                  <div className="logo-bubble">N</div>
                  <div className="logo-bubble">G</div>
                  <div className="logo-bubble">A</div>
               </div>
               <div className="trust-card glass">
                 <Star fill="#f59e0b" color="#f59e0b" size={16} />
                 <span>Trusted by 500+ Companies</span>
               </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="features-section section">
        <div className="container">
          <div className="section-header">
            <h2>Why Businesses Love Funngro</h2>
            <p>We connect you with the right talent to solve your business challenges.</p>
          </div>
          <div className="features-grid">
            {features.map((feat, i) => (
              <div key={i} className="feature-card">
                <div className="feat-icon">{feat.icon}</div>
                <h3>{feat.title}</h3>
                <p>{feat.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="process-section section">
        <div className="container">
          <div className="process-container glass">
            <div className="process-header">
              <h2>How it works for Companies</h2>
              <p>Hire talent in 3 easy steps</p>
            </div>
            <div className="steps-grid">
              <div className="step">
                <div className="step-num">1</div>
                <h4>Post a Project</h4>
                <p>Define your requirements and budget for the task or internship.</p>
              </div>
              <div className="step">
                <div className="step-num">2</div>
                <h4>Select Talent</h4>
                <p>Review applications and pick the best students for your needs.</p>
              </div>
              <div className="step">
                <div className="step-num">3</div>
                <h4>Get Results</h4>
                <p>Collaborate via our platform and receive high-quality deliverables.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="contact-section section">
        <div className="container contact-grid">
          <div className="contact-info">
             <h2>Interested in hiring at scale?</h2>
             <p>Our enterprise solutions help you manage large-scale internship programs with ease.</p>
             <div className="contact-item">
                <Mail className="color-primary" />
                <span>business@funngro.com</span>
             </div>
          </div>
          <div className="contact-form glass">
             <input type="text" placeholder="Full Name" />
             <input type="email" placeholder="Work Email" />
             <textarea placeholder="Tell us about your needs"></textarea>
             <button className="btn btn-primary w-full">Send Inquiry</button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default CompanyPage;
