import React, { useState } from 'react';
import { NavLink } from 'react-router-dom';
import { Trophy, Home, User, Users, Menu, X, LayoutDashboard, LogOut } from 'lucide-react';
import { Button } from './Button';

const NavItem: React.FC<{ to: string; icon: React.ReactNode; label: string; onClick?: () => void }> = ({ to, icon, label, onClick }) => (
  <NavLink
    to={to}
    onClick={onClick}
    className={({ isActive }) =>
      `flex items-center gap-2 px-4 py-2 font-display text-sm tracking-widest transition-colors duration-200 ${
        isActive ? 'text-neon-blue border-b-2 border-neon-blue bg-neon-blue/5' : 'text-gray-400 hover:text-white'
      }`
    }
  >
    {icon}
    <span>{label}</span>
  </NavLink>
);

export const Layout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <div className="min-h-screen bg-dark-950 text-gray-100 flex flex-col overflow-x-hidden">
      {/* Navbar */}
      <nav className="fixed top-0 w-full z-50 bg-dark-950/80 backdrop-blur-md border-b border-white/10">
        <div className="container mx-auto px-4 h-20 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-tr from-neon-blue to-neon-purple clip-path-slant flex items-center justify-center">
               <Trophy className="text-white w-6 h-6" />
            </div>
            <span className="font-display text-2xl font-bold tracking-widest text-white">NEXUS</span>
          </div>

          <div className="hidden md:flex items-center gap-2">
            <NavItem to="/" icon={<Home size={16} />} label="HOME" />
            <NavItem to="/tournaments" icon={<Trophy size={16} />} label="TOURNAMENTS" />
            <NavItem to="/teams" icon={<Users size={16} />} label="TEAMS" />
            <NavItem to="/leaderboard" icon={<LayoutDashboard size={16} />} label="RANKING" />
            <NavItem to="/dashboard" icon={<User size={16} />} label="DASHBOARD" />
          </div>

          <div className="hidden md:flex items-center gap-4">
            <Button variant="outline" size="sm">LOGIN</Button>
            <Button variant="primary" size="sm" glow>JOIN NOW</Button>
          </div>

          {/* Mobile Toggle */}
          <button 
            className="md:hidden text-white"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X /> : <Menu />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="md:hidden absolute top-20 left-0 w-full bg-dark-900 border-b border-neon-blue/20 p-4 flex flex-col gap-2">
            <NavItem to="/" icon={<Home size={16} />} label="HOME" onClick={() => setIsMobileMenuOpen(false)} />
            <NavItem to="/tournaments" icon={<Trophy size={16} />} label="TOURNAMENTS" onClick={() => setIsMobileMenuOpen(false)} />
            <NavItem to="/teams" icon={<Users size={16} />} label="TEAMS" onClick={() => setIsMobileMenuOpen(false)} />
            <NavItem to="/leaderboard" icon={<LayoutDashboard size={16} />} label="RANKING" onClick={() => setIsMobileMenuOpen(false)} />
            <NavItem to="/dashboard" icon={<User size={16} />} label="DASHBOARD" onClick={() => setIsMobileMenuOpen(false)} />
            <div className="flex flex-col gap-2 mt-4 pt-4 border-t border-gray-800">
              <Button variant="outline" className="w-full">LOGIN</Button>
              <Button variant="primary" className="w-full">JOIN NOW</Button>
            </div>
          </div>
        )}
      </nav>

      {/* Main Content */}
      <main className="flex-grow pt-20">
        {children}
      </main>

      {/* Footer */}
      <footer className="bg-dark-900 border-t border-white/5 pt-12 pb-6">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <Trophy className="text-neon-blue" />
                <span className="font-display font-bold text-xl">NEXUS</span>
              </div>
              <p className="text-gray-400 text-sm leading-relaxed">
                The ultimate platform for esports tournaments. Compete, win, and dominate the leaderboard.
              </p>
            </div>
            <div>
              <h4 className="font-display font-bold text-lg mb-4 text-neon-purple">PLATFORM</h4>
              <ul className="space-y-2 text-gray-400 text-sm">
                <li><a href="#" className="hover:text-neon-blue transition">Browse Tournaments</a></li>
                <li><a href="#" className="hover:text-neon-blue transition">Leaderboards</a></li>
                <li><a href="#" className="hover:text-neon-blue transition">Partner with us</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-display font-bold text-lg mb-4 text-neon-purple">SUPPORT</h4>
              <ul className="space-y-2 text-gray-400 text-sm">
                <li><a href="#" className="hover:text-neon-blue transition">Help Center</a></li>
                <li><a href="#" className="hover:text-neon-blue transition">Terms of Service</a></li>
                <li><a href="#" className="hover:text-neon-blue transition">Privacy Policy</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-display font-bold text-lg mb-4 text-neon-purple">NEWSLETTER</h4>
              <div className="flex gap-2">
                <input type="email" placeholder="Email Address" className="bg-dark-800 border border-gray-700 px-3 py-2 text-sm text-white w-full focus:outline-none focus:border-neon-blue" />
                <Button size="sm">GO</Button>
              </div>
            </div>
          </div>
          <div className="text-center text-gray-600 text-xs border-t border-gray-800 pt-6">
            © 2024 NEXUS ESPORTS. ALL RIGHTS RESERVED.
          </div>
        </div>
      </footer>
    </div>
  );
};