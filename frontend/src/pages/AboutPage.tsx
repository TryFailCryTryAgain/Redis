import { Link } from 'react-router-dom';
import './AboutPage.css';

function AboutPage() {
  return (
    <div className="about-page">
      <nav className="navbar">
        <div className="nav-container">
          <Link to="/" className="nav-logo">
            MyApp
          </Link>
          <div className="nav-menu">
            <Link to="/" className="nav-link">
              Home
            </Link>
            <Link to="/about" className="nav-link active">
              About
            </Link>
            <Link to="/login" className="nav-link">
              Login
            </Link>
            <Link to="/signup" className="nav-link nav-signup">
              Sign Up
            </Link>
          </div>
        </div>
      </nav>

      <main className="about-content">
        <div className="about-container">
          <h1>About MyApp</h1>
          <p className="intro">
            MyApp is a revolutionary platform designed to streamline your daily workflow 
            and boost productivity like never before.
          </p>

          <section className="about-section">
            <h2>Our Mission</h2>
            <p>
              We believe that everyone deserves access to powerful, intuitive tools that 
              make their work easier and more efficient. Our mission is to provide a 
              seamless experience that helps you focus on what matters most.
            </p>
          </section>

          <section className="about-section">
            <h2>What We Offer</h2>
            <div className="features-list">
              <div className="feature-item">
                <h3>Task Management</h3>
                <p>Organize your tasks with our intuitive interface</p>
              </div>
              <div className="feature-item">
                <h3>Team Collaboration</h3>
                <p>Work together seamlessly with your team members</p>
              </div>
              <div className="feature-item">
                <h3>Real-time Updates</h3>
                <p>Stay synchronized with instant notifications</p>
              </div>
              <div className="feature-item">
                <h3>Analytics</h3>
                <p>Track your progress with detailed insights</p>
              </div>
            </div>
          </section>

          <section className="about-section">
            <h2>Ready to Get Started?</h2>
            <p>
              Join thousands of users who have already transformed their workflow with MyApp.
            </p>
            <div className="cta-section">
              <Link to="/signup" className="cta-button" data-testid="about-signup-cta">
                Start Your Free Trial
              </Link>
            </div>
          </section>
        </div>
      </main>
    </div>
  );
}

export default AboutPage;
