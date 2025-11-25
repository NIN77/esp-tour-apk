import React from 'react';
import { HashRouter, Routes, Route, Navigate } from 'react-router-dom';
import { Layout } from './components/Layout';
import { Home } from './pages/Home';
import { Tournaments } from './pages/Tournaments';
import { TournamentDetail } from './pages/TournamentDetail';
import { Dashboard } from './pages/Dashboard';

// Placeholder components for routes not fully implemented in this demo
const Teams = () => <div className="container mx-auto px-4 py-20 text-center"><h1 className="text-4xl font-display">TEAMS COMING SOON</h1></div>;
const Leaderboard = () => <div className="container mx-auto px-4 py-20 text-center"><h1 className="text-4xl font-display">LEADERBOARD COMING SOON</h1></div>;

const App: React.FC = () => {
  return (
    <HashRouter>
      <Layout>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/tournaments" element={<Tournaments />} />
          <Route path="/tournaments/:id" element={<TournamentDetail />} />
          <Route path="/teams" element={<Teams />} />
          <Route path="/leaderboard" element={<Leaderboard />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </Layout>
    </HashRouter>
  );
};

export default App;