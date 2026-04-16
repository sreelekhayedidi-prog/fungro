import React from 'react';
import { Rocket, Target, DollarSign, BookOpen, ChevronRight, CheckCircle2 } from 'lucide-react';
import './TeenPage.css';

const TeenPage = () => {
  const categories = [
    { title: 'Social Media', icon: <Rocket size={24} />, desc: 'Content creation for top brands.' },
    { title: 'Data Entry', icon: <Target size={24} />, desc: 'Organize data for modern businesses.' },
    { title: 'Research', icon: <BookOpen size={24} />, desc: 'Gather insights for innovative projects.' },
    { title: 'Design', icon: <DollarSign size={24} />, desc: 'Create visuals that tell stories.' },
  ];

  return (
    <div className="teen-page">
      {/* Hero Section */}
      <section className="hero-section">
        <div className="container hero-grid">
          <div className="hero-content">
            <span className="badge">For the Ambitious Teen</span>
            <h1>Real Work, Real Money: <span className="highlight">Internships for Students</span></h1>
            <p className="hero-lead">
              Start your career at 14+. Get <strong>teen jobs</strong> that build your resume, teach you <strong>skills learning</strong>, and help you earn while you grow.
            </p>
            <div className="hero-btns">
              <button className="btn btn-primary btn-lg">Apply for Jobs <ChevronRight size={20} /></button>
              <button className="btn btn-outline btn-lg">Learn Skills</button>
            </div>
          </div>
          <div className="hero-image">
            <div className="image-placeholder glass">
              <div className="floating-card c1 glass">
                <DollarSign color="#10b981" />
                <span>Earned ₹500</span>
              </div>
              <div className="floating-card c2 glass">
                <CheckCircle2 color="#6366f1" />
                <span>Task Completed</span>
              </div>
              {/* Note: In a real app, I'd use an image here. Since I can't generate one easily in JSX without a tool, I'll use a styled div */}
              <div className="main-visual">
                🚀
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Categories Section */}
      <section className="categories-section section">
        <div className="container">
          <div className="section-header">
            <h2>Explore Work Categories</h2>
            <p>Find the perfect project that matches your interests and schedule.</p>
          </div>
          <div className="categories-grid">
            {categories.map((cat, i) => (
              <div key={i} className="category-card">
                <div className="cat-icon">{cat.icon}</div>
                <h3>{cat.title}</h3>
                <p>{cat.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="benefits-section section">
        <div className="container benefits-grid">
          <div className="benefits-image">
             <div className="stats-box glass">
                <div className="stat">
                  <h3>100K+</h3>
                  <p>Teens Earning</p>
                </div>
                <div className="stat">
                  <h3>500+</h3>
                  <p>Top Brands</p>
                </div>
             </div>
          </div>
          <div className="benefits-content">
            <h2>Why start on Funngro?</h2>
            <ul className="benefit-list">
              <li>
                <div className="check"><CheckCircle2 size={24} /></div>
                <div>
                  <h4>Gain Experience</h4>
                  <p>Build a professional portfolio before you even graduate college.</p>
                </div>
              </li>
              <li>
                <div className="check"><CheckCircle2 size={24} /></div>
                <div>
                  <h4>Financial Independence</h4>
                  <p>Learn to manage money by earning it through your own hard work.</p>
                </div>
              </li>
              <li>
                <div className="check"><CheckCircle2 size={24} /></div>
                <div>
                  <h4>Continuous Skills Learning</h4>
                  <p>Access curated courses that teach you what schools don't.</p>
                </div>
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta-section section">
        <div className="container glass cta-container">
          <h2>Ready to get your first teen job?</h2>
          <p>Join thousands of students who are already working and learning.</p>
          <button className="btn btn-primary btn-xl">Download Funngro App</button>
        </div>
      </section>
    </div>
  );
};

export default TeenPage;
