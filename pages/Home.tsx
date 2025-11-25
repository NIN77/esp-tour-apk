import React from 'react';
import { Button } from '../components/Button';
import { Link } from 'react-router-dom';
import { GAMES, TOURNAMENTS } from '../constants';
import { TournamentCard } from '../components/TournamentCard';
import { Swords, Globe, Zap } from 'lucide-react';

export const Home = () => {
  return (
    <div className="flex flex-col gap-20 pb-20">
      
      {/* Hero Section */}
      <section className="relative h-[90vh] flex items-center justify-center overflow-hidden">
        {/* Background Video/Image Mock */}
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1542751371-adc38448a05e?q=80&w=2670&auto=format&fit=crop" 
            className="w-full h-full object-cover opacity-30"
            alt="Esports Arena"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-dark-950 via-dark-950/60 to-transparent" />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-neon-blue/10 via-transparent to-transparent" />
        </div>

        <div className="relative z-10 text-center px-4 max-w-5xl mx-auto">
          <div className="inline-block px-4 py-1 border border-neon-blue/30 rounded-full bg-neon-blue/5 mb-6 backdrop-blur-sm">
            <span className="text-neon-blue text-sm font-bold tracking-widest uppercase animate-pulse">Live Tournament: Summer Split 2024</span>
          </div>
          <h1 className="text-6xl md:text-8xl font-display font-black text-white mb-6 uppercase tracking-tighter leading-none">
            Host. <span className="text-transparent bg-clip-text bg-gradient-to-r from-neon-blue to-neon-purple text-glow">Compete.</span> Dominate.
          </h1>
          <p className="text-gray-300 text-lg md:text-xl max-w-2xl mx-auto mb-10 leading-relaxed font-light">
            The next generation esports platform. Join high-stakes tournaments, build your team, and climb the global leaderboards.
          </p>
          <div className="flex flex-col md:flex-row gap-6 justify-center">
             <Link to="/tournaments">
               <Button variant="primary" size="lg" glow>Browse Tournaments</Button>
             </Link>
             <Link to="/dashboard">
               <Button variant="outline" size="lg">Create Tournament</Button>
             </Link>
          </div>
        </div>
      </section>

      {/* Game Carousel (Static Grid for now) */}
      <section className="container mx-auto px-4">
        <div className="flex flex-wrap justify-center gap-6">
          {GAMES.map((game) => (
            <div key={game.id} className="group flex flex-col items-center gap-2 cursor-pointer transition transform hover:scale-110">
              <div className="w-20 h-20 rounded-2xl bg-dark-800 border border-gray-700 flex items-center justify-center group-hover:border-neon-purple group-hover:shadow-[0_0_15px_rgba(188,19,254,0.5)] transition-all">
                 <Swords className={`w-8 h-8 ${game.color}`} />
              </div>
              <span className="text-sm font-display font-bold text-gray-400 group-hover:text-white uppercase tracking-wider">{game.name}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Featured Tournaments */}
      <section className="container mx-auto px-4">
        <div className="flex justify-between items-end mb-10">
          <div>
            <h2 className="text-3xl font-display font-bold text-white mb-2">FEATURED <span className="text-neon-blue">TOURNAMENTS</span></h2>
            <p className="text-gray-400">Join the battle in trending competitions.</p>
          </div>
          <Link to="/tournaments" className="text-neon-blue hover:text-white transition flex items-center gap-2 text-sm font-bold uppercase tracking-wider">
            View All <Zap size={16} />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {TOURNAMENTS.map(t => <TournamentCard key={t.id} tournament={t} />)}
        </div>
      </section>

      {/* Features / Why Us */}
      <section className="container mx-auto px-4 py-20 border-t border-white/5">
         <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="p-8 bg-dark-900 border border-gray-800 relative overflow-hidden group">
               <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition">
                  <Globe size={100} />
               </div>
               <Globe className="text-neon-blue mb-4 w-10 h-10" />
               <h3 className="text-xl font-display font-bold mb-2">Global Matchmaking</h3>
               <p className="text-gray-400 text-sm">Connect with players from around the world with our low-latency servers.</p>
            </div>
            <div className="p-8 bg-dark-900 border border-gray-800 relative overflow-hidden group">
               <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition">
                  <Zap size={100} />
               </div>
               <Zap className="text-neon-purple mb-4 w-10 h-10" />
               <h3 className="text-xl font-display font-bold mb-2">Instant Payouts</h3>
               <p className="text-gray-400 text-sm">Automated prize distribution securely to your wallet immediately after match verification.</p>
            </div>
            <div className="p-8 bg-dark-900 border border-gray-800 relative overflow-hidden group">
               <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition">
                  <Swords size={100} />
               </div>
               <Swords className="text-neon-pink mb-4 w-10 h-10" />
               <h3 className="text-xl font-display font-bold mb-2">Anti-Cheat Protected</h3>
               <p className="text-gray-400 text-sm">Industry-leading anti-cheat integration ensures fair play for every participant.</p>
            </div>
         </div>
      </section>

    </div>
  );
};