import React, { useRef, useEffect } from 'react';
import { Tournament } from '../types';
import { Trophy, Users, Calendar, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

interface TournamentCardProps {
  tournament: Tournament;
}

export const TournamentCard: React.FC<TournamentCardProps> = ({ tournament }) => {
  const percentage = (tournament.registeredTeams / tournament.maxTeams) * 100;
  const parallaxRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      if (!parallaxRef.current) return;
      const parent = parallaxRef.current.parentElement;
      if (!parent) return;

      const rect = parent.getBoundingClientRect();
      const viewHeight = window.innerHeight;

      // Only animate if in view (with buffer)
      if (rect.bottom < -50 || rect.top > viewHeight + 50) return;

      const speed = 20; // px movement range
      // Calculate relative position (-1 to 1) from center of viewport
      const relativePos = (rect.top + rect.height / 2 - viewHeight / 2) / (viewHeight / 2);
      
      // Apply transform
      parallaxRef.current.style.transform = `translateY(${relativePos * speed}px)`;
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    // Initial calculation
    handleScroll();

    return () => window.removeEventListener('scroll', handleScroll);
  }, []);
  
  const statusColors = {
    'Upcoming': 'bg-neon-blue text-black',
    'Ongoing': 'bg-neon-green text-black animate-pulse',
    'Completed': 'bg-gray-600 text-gray-200',
  };

  return (
    <div className="group relative bg-dark-800 border border-gray-800 overflow-hidden hover:border-neon-blue transition-all duration-300 h-full flex flex-col">
      {/* Background Image Overlay with Parallax */}
      <div className="absolute inset-0 z-0 overflow-hidden">
         {/* Parallax Container: Taller than parent to allow movement without gaps */}
         <div ref={parallaxRef} className="absolute -inset-x-0 -top-[15%] h-[130%] w-full will-change-transform">
            <img 
               src={tournament.image} 
               alt={tournament.title} 
               className="w-full h-full object-cover opacity-50 group-hover:scale-110 transition duration-700 ease-out" 
            />
         </div>
         {/* Gradient Overlay for Text Readability */}
         <div className="absolute inset-0 bg-gradient-to-t from-dark-900 via-dark-900/90 to-transparent pointer-events-none" />
      </div>

      <div className="relative z-10 p-5 flex flex-col h-full">
        <div className="flex justify-between items-start mb-16">
          <span className={`px-2 py-0.5 text-xs font-bold uppercase tracking-wider ${statusColors[tournament.status]}`}>
            {tournament.status}
          </span>
          <span className="bg-black/50 backdrop-blur px-2 py-1 text-xs border border-white/10 text-white flex items-center gap-1">
             <Trophy size={12} className="text-yellow-400" /> ${tournament.prizePool}
          </span>
        </div>

        <div className="mt-auto">
          <h3 className="text-xl font-display font-bold text-white mb-1 group-hover:text-neon-blue transition drop-shadow-md">{tournament.title}</h3>
          <div className="flex items-center gap-4 text-sm text-gray-400 mb-4">
             <span className="flex items-center gap-1"><Users size={14} /> {tournament.format}</span>
             <span className="flex items-center gap-1"><Calendar size={14} /> {new Date(tournament.startTime).toLocaleDateString()}</span>
          </div>

          <div className="mb-4">
            <div className="flex justify-between text-xs text-gray-400 mb-1">
              <span>Slots Filled</span>
              <span className="text-neon-blue">{tournament.registeredTeams}/{tournament.maxTeams}</span>
            </div>
            <div className="w-full bg-gray-700/50 h-1.5 rounded-full overflow-hidden backdrop-blur-sm">
              <div className="h-full bg-neon-blue shadow-[0_0_10px_#00f3ff]" style={{ width: `${percentage}%` }}></div>
            </div>
          </div>

          <Link to={`/tournaments/${tournament.id}`}>
             <button className="w-full py-3 bg-white/5 border border-white/10 hover:bg-neon-blue hover:text-black hover:border-neon-blue transition-all duration-300 flex items-center justify-center gap-2 text-sm font-bold uppercase tracking-wider backdrop-blur-sm">
               Details <ArrowRight size={16} />
             </button>
          </Link>
        </div>
      </div>
    </div>
  );
};