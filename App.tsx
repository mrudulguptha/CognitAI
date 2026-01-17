
import React from 'react';
import { HashRouter as Router, Routes, Route } from 'react-router-dom';
import LandingPage from './pages/LandingPage';
import InteractionPage from './pages/InteractionPage';
import ParentDashboard from './pages/ParentDashboard';

const App: React.FC = () => {
  return (
    <Router>
      <div className="antialiased font-sans">
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/play" element={<InteractionPage />} />
          <Route path="/parent" element={<ParentDashboard />} />
        </Routes>
      </div>
    </Router>
  );
};

export default App;
