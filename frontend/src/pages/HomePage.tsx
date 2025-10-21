import { Link } from 'react-router-dom';
import './HomePage.css';

function HomePage() {
  return (
    <div className="home-page">
      <nav className="navbar">
        <div className="nav-container">
          <Link to="/" className="nav-logo">
            MyApp
          </Link>
          <div className="nav-menu">
            <Link to="/" className="nav-link">
              Home
            </Link>
            <Link to="/about" className="nav-link">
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

      <main className="hero-section">
        <div className="hero-content">
          <h1 className="hero-title">Welcome to MyApp</h1>
          <p className="hero-subtitle">
            The best platform to manage your tasks and boost your productivity.
            Join thousands of users who trust us with their daily workflow.
          </p>
          <div className="hero-buttons">
            <Link to="/signup" className="cta-button primary" data-testid="signup-cta">
              Get Started - Sign Up Now
            </Link>
            <Link to="/about" className="cta-button secondary">
              Learn More
            </Link>
          </div>
        </div>
      </main>

      <section className="features">
        <div className="features-container">
          <h2>Why Choose MyApp?</h2>
          <div className="features-grid">
            <div className="feature-card">
              <h3>Easy to Use</h3>
              <p>Intuitive interface designed for everyone</p>
            </div>
            <div className="feature-card">
              <h3>Secure</h3>
              <p>Your data is protected with enterprise-grade security</p>
            </div>
            <div className="feature-card">
              <h3>Fast</h3>
              <p>Lightning-fast performance for seamless experience</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default HomePage;
