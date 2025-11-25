import React, { useState } from 'react';
import { TOURNAMENTS, GAMES } from '../constants';
import { TournamentCard } from '../components/TournamentCard';
import { Filter, Search } from 'lucide-react';

export const Tournaments = () => {
  const [selectedGame, setSelectedGame] = useState<string>('all');
  const [statusFilter, setStatusFilter] = useState<string>('all');

  const filteredTournaments = TOURNAMENTS.filter(t => {
    if (selectedGame !== 'all' && t.gameId !== selectedGame) return false;
    if (statusFilter !== 'all' && t.status.toLowerCase() !== statusFilter) return false;
    return true;
  });

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="flex flex-col gap-4 mb-8">
        <h1 className="text-4xl font-display font-bold">BROWSE TOURNAMENTS</h1>
        <p className="text-gray-400">Find your next challenge.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        {/* Filters Sidebar */}
        <aside className="lg:col-span-1 space-y-6">
           <div className="bg-dark-900 p-6 border border-gray-800">
              <div className="flex items-center gap-2 mb-4 text-neon-blue">
                 <Filter size={20} />
                 <h3 className="font-display font-bold text-lg">FILTERS</h3>
              </div>
              
              <div className="mb-6">
                <label className="text-xs font-bold text-gray-500 uppercase mb-2 block">Search</label>
                <div className="relative">
                  <input type="text" placeholder="Search..." className="w-full bg-dark-950 border border-gray-700 p-2 pl-8 text-sm text-white focus:border-neon-blue outline-none" />
                  <Search size={14} className="absolute left-2 top-3 text-gray-500" />
                </div>
              </div>

              <div className="mb-6">
                 <label className="text-xs font-bold text-gray-500 uppercase mb-2 block">Game Title</label>
                 <select 
                    value={selectedGame}
                    onChange={(e) => setSelectedGame(e.target.value)}
                    className="w-full bg-dark-950 border border-gray-700 p-2 text-sm text-white focus:border-neon-blue outline-none"
                 >
                    <option value="all">All Games</option>
                    {GAMES.map(g => <option key={g.id} value={g.id}>{g.name}</option>)}
                 </select>
              </div>

              <div className="mb-6">
                 <label className="text-xs font-bold text-gray-500 uppercase mb-2 block">Status</label>
                 <div className="space-y-2">
                    {['all', 'upcoming', 'ongoing', 'completed'].map(status => (
                        <label key={status} className="flex items-center gap-2 cursor-pointer group">
                           <input 
                              type="radio" 
                              name="status" 
                              value={status}
                              checked={statusFilter === status}
                              onChange={(e) => setStatusFilter(e.target.value)}
                              className="hidden" 
                           />
                           <div className={`w-4 h-4 border ${statusFilter === status ? 'bg-neon-blue border-neon-blue' : 'border-gray-600 group-hover:border-neon-blue'} flex items-center justify-center`}></div>
                           <span className={`text-sm uppercase ${statusFilter === status ? 'text-white' : 'text-gray-400 group-hover:text-white'}`}>{status}</span>
                        </label>
                    ))}
                 </div>
              </div>
           </div>
        </aside>

        {/* Listings */}
        <div className="lg:col-span-3">
           {filteredTournaments.length > 0 ? (
             <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
               {filteredTournaments.map(t => <TournamentCard key={t.id} tournament={t} />)}
             </div>
           ) : (
             <div className="text-center py-20 bg-dark-900 border border-gray-800 border-dashed">
                <p className="text-gray-500">No tournaments found matching your filters.</p>
             </div>
           )}
        </div>
      </div>
    </div>
  );
};