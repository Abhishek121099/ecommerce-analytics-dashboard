/**
 * Main Application Component
 * 
 * Root component of the E-Commerce Analytics Dashboard.
 * Provides the application shell including header, navigation,
 * and main content area.
 * 
 * Architecture:
 * - Header section with title, description, and feature highlights
 * - Main content area containing the Dashboard component
 * - Global styling and layout structure
 */

import './chartSetup';
import Dashboard from './pages/Dashboard';

function App() {
  return (
    <div className="app-shell">
      {/* Application Header */}
      <header className="app-header">
        <div className="header-content">
          <div className="header-main">
            <p className="eyebrow">📊 E-Commerce Analytics Platform</p>
            <h1>Funnel & Conversion Analytics Dashboard</h1>
            <p className="lede">
              Comprehensive analytics platform to track user journey across the e-commerce funnel, 
              identify conversion bottlenecks, analyze revenue channels, and optimize sales performance 
              through data-driven insights.
            </p>
            {/* Feature Highlights */}
            <div className="header-features">
              <div className="feature-item">
                <span className="feature-icon">🎯</span>
                <span>Funnel Analysis</span>
              </div>
              <div className="feature-item">
                <span className="feature-icon">📈</span>
                <span>Conversion Tracking</span>
              </div>
              <div className="feature-item">
                <span className="feature-icon">💰</span>
                <span>Revenue Analytics</span>
              </div>
              <div className="feature-item">
                <span className="feature-icon">🔍</span>
                <span>Drop-off Insights</span>
              </div>
            </div>
          </div>
          {/* Technology Stack Badges */}
          <div className="header-badges">
            <span className="badge">React</span>
            <span className="badge">Chart.js</span>
            <span className="badge">Vite</span>
          </div>
        </div>
      </header>
      
      {/* Main Dashboard Content */}
      <main>
        <Dashboard />
      </main>
    </div>
  );
}

export default App;
