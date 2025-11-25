import React from 'react';
import { useParams } from 'react-router-dom';
import { TOURNAMENTS } from '../constants';
import { Button } from '../components/Button';
import { Trophy, Users, Calendar, Clock, Shield, Share2, Info } from 'lucide-react';
import { Bracket } from '../components/Bracket';

export const TournamentDetail = () => {
  const { id } = useParams();
  const tournament = TOURNAMENTS.find(t => t.id === id) || TOURNAMENTS[0]; // Fallback to first for demo

  return (
    <div className="min-h-screen pb-20">
      {/* Header Banner */}
      <div className="h-[40vh] relative">
         <img src={tournament.image} alt={tournament.title} className="w-full h-full object-cover" />
         <div className="absolute inset-0 bg-gradient-to-t from-dark-950 via-dark-950/80 to-transparent" />
         <div className="absolute bottom-0 left-0 w-full p-8 container mx-auto">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
               <div>
                  <span className="text-neon-blue font-bold tracking-widest uppercase text-sm mb-2 block">{tournament.gameId} Tournament</span>
                  <h1 className="text-4xl md:text-6xl font-display font-black text-white mb-4 uppercase">{tournament.title}</h1>
                  <div className="flex gap-6 text-gray-300 text-sm font-bold tracking-wider">
                     <span className="flex items-center gap-2"><Calendar size={18} className="text-neon-purple" /> {new Date(tournament.startTime).toLocaleDateString()}</span>
                     <span className="flex items-center gap-2"><Users size={18} className="text-neon-purple" /> {tournament.registeredTeams}/{tournament.maxTeams} Teams</span>
                     <span className="flex items-center gap-2"><Shield size={18} className="text-neon-purple" /> {tournament.format}</span>
                  </div>
               </div>
               
               <div className="flex gap-4">
                  <Button variant="outline" size="md"><Share2 size={18} /></Button>
                  <Button variant="primary" size="lg" glow>JOIN NOW • ${tournament.entryFee}</Button>
               </div>
            </div>
         </div>
      </div>

      <div className="container mx-auto px-4 mt-8 grid grid-cols-1 lg:grid-cols-3 gap-8">
         {/* Main Content */}
         <div className="lg:col-span-2 space-y-8">
            
            {/* Prize Pool */}
            <div className="bg-dark-900 border border-gray-800 p-8 relative overflow-hidden">
               <div className="absolute top-0 right-0 p-4 opacity-5">
                  <Trophy size={150} />
               </div>
               <h3 className="font-display font-bold text-2xl mb-6 flex items-center gap-2">
                  <Trophy className="text-yellow-400" /> PRIZE POOL BREAKDOWN
               </h3>
               <div className="grid grid-cols-3 gap-4 text-center">
                  <div className="p-4 bg-dark-950 border border-yellow-500/30 rounded-lg">
                     <span className="block text-3xl font-bold text-yellow-400 mb-1">1st</span>
                     <span className="text-gray-400 text-sm">${tournament.prizePool * 0.5}</span>
                  </div>
                  <div className="p-4 bg-dark-950 border border-gray-700 rounded-lg">
                     <span className="block text-2xl font-bold text-gray-300 mb-1">2nd</span>
                     <span className="text-gray-400 text-sm">${tournament.prizePool * 0.3}</span>
                  </div>
                  <div className="p-4 bg-dark-950 border border-orange-700/30 rounded-lg">
                     <span className="block text-2xl font-bold text-orange-400 mb-1">3rd</span>
                     <span className="text-gray-400 text-sm">${tournament.prizePool * 0.2}</span>
                  </div>
               </div>
            </div>

            {/* Bracket */}
            <div className="bg-dark-900 border border-gray-800">
               <div className="p-4 border-b border-gray-800">
                  <h3 className="font-display font-bold text-lg">TOURNAMENT BRACKET</h3>
               </div>
               <Bracket />
            </div>

            {/* Rules */}
            <div className="bg-dark-900 border border-gray-800 p-8">
               <h3 className="font-display font-bold text-xl mb-4 flex items-center gap-2"><Info /> RULES & FORMAT</h3>
               <ul className="list-disc list-inside text-gray-400 space-y-2 text-sm leading-relaxed">
                  <li>All participants must check in 30 minutes before start time.</li>
                  <li>Use of unauthorized software or scripts leads to immediate disqualification.</li>
                  <li>Teams must record their gameplay for dispute resolution.</li>
                  <li>In case of server failure, the match will be replayed.</li>
               </ul>
            </div>
         </div>

         {/* Sidebar */}
         <div className="space-y-6">
            <div className="bg-dark-900 border border-gray-800 p-6">
               <h3 className="font-display font-bold text-lg mb-4">REGISTERED TEAMS</h3>
               <div className="space-y-3">
                  {[1,2,3,4,5].map((i) => (
                     <div key={i} className="flex items-center gap-3 p-2 hover:bg-white/5 transition">
                        <div className="w-8 h-8 bg-gray-700 rounded-full flex items-center justify-center text-xs font-bold">T{i}</div>
                        <span className="text-sm font-bold text-gray-300">Team Alpha {i}</span>
                     </div>
                  ))}
                  <div className="text-center pt-2">
                     <span className="text-xs text-neon-blue cursor-pointer hover:underline">View All Teams</span>
                  </div>
               </div>
            </div>
            
            <div className="bg-gradient-to-br from-neon-purple/20 to-dark-900 border border-neon-purple/30 p-6">
               <h3 className="font-display font-bold text-lg mb-2 text-white">NEED HELP?</h3>
               <p className="text-xs text-gray-400 mb-4">Join our Discord for live support during the tournament.</p>
               <Button variant="outline" className="w-full text-xs">JOIN DISCORD</Button>
            </div>
         </div>
      </div>
    </div>
  );
};