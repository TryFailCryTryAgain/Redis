import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import './DashboardPage.css';

function DashboardPage() {
  const [userEmail, setUserEmail] = useState('');
  const [isLoading, setIsLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    // Check if user is logged in
    const email = localStorage.getItem('userEmail');
    const userId = localStorage.getItem('userId');
    
    if (!email || !userId) {
      // Redirect to signup if not logged in
      navigate('/signup');
      return;
    }
    
    setUserEmail(email);
    setIsLoading(false);
  }, [navigate]);

  const handleLogout = () => {
    localStorage.removeItem('userEmail');
    localStorage.removeItem('userId');
    navigate('/');
  };

  if (isLoading) {
    return (
      <div className="dashboard-page">
        <div className="loading">Loading...</div>
      </div>
    );
  }

  return (
    <div className="dashboard-page">
      <nav className="dashboard-nav">
        <div className="nav-container">
          <Link to="/" className="nav-logo">
            MyApp
          </Link>
          <div className="nav-menu">
            <span className="user-email" data-testid="user-email">
              {userEmail}
            </span>
            <button 
              onClick={handleLogout} 
              className="logout-button"
              data-testid="logout-button"
            >
              Logout
            </button>
          </div>
        </div>
      </nav>

      <main className="dashboard-content">
        <div className="dashboard-container">
          <div className="welcome-section">
            <h1>Welcome to your Dashboard!</h1>
            <p>Hello {userEmail}, you've successfully signed up for MyApp.</p>
          </div>

          <div className="dashboard-grid">
            <div className="dashboard-card">
              <h3>Tasks</h3>
              <div className="card-content">
                <div className="stat-number">0</div>
                <p>Active tasks</p>
                <button className="card-action" data-testid="add-task-button">
                  Add New Task
                </button>
              </div>
            </div>

            <div className="dashboard-card">
              <h3>Projects</h3>
              <div className="card-content">
                <div className="stat-number">0</div>
                <p>Active projects</p>
                <button className="card-action" data-testid="create-project-button">
                  Create Project
                </button>
              </div>
            </div>

            <div className="dashboard-card">
              <h3>Team Members</h3>
              <div className="card-content">
                <div className="stat-number">1</div>
                <p>Just you for now</p>
                <button className="card-action" data-testid="invite-member-button">
                  Invite Members
                </button>
              </div>
            </div>

            <div className="dashboard-card">
              <h3>Completed</h3>
              <div className="card-content">
                <div className="stat-number">0</div>
                <p>Tasks completed</p>
                <button className="card-action" data-testid="view-completed-button">
                  View All
                </button>
              </div>
            </div>
          </div>

          <div className="recent-activity">
            <h2>Recent Activity</h2>
            <div className="activity-list">
              <div className="activity-item">
                <div className="activity-icon">🎉</div>
                <div className="activity-content">
                  <p><strong>Welcome!</strong> You've successfully created your account.</p>
                  <span className="activity-time">Just now</span>
                </div>
              </div>
            </div>
          </div>

          <div className="getting-started">
            <h2>Getting Started</h2>
            <div className="steps-list">
              <div className="step-item completed">
                <div className="step-number">1</div>
                <div className="step-content">
                  <h4>Create your account</h4>
                  <p>✅ Completed</p>
                </div>
              </div>
              <div className="step-item">
                <div className="step-number">2</div>
                <div className="step-content">
                  <h4>Create your first task</h4>
                  <p>Get organized by adding your first task</p>
                </div>
              </div>
              <div className="step-item">
                <div className="step-number">3</div>
                <div className="step-content">
                  <h4>Invite team members</h4>
                  <p>Collaborate with others by inviting them to join</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}

export default DashboardPage;
