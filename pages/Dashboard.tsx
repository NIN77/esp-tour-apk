import React from 'react';
import { MOCK_USER } from '../constants';
import { Button } from '../components/Button';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { Wallet, Trophy, Target, Clock, PlusCircle, Settings } from 'lucide-react';
import { Link } from 'react-router-dom';

const data = [
  { name: 'Jan', wins: 4, matches: 10 },
  { name: 'Feb', wins: 3, matches: 8 },
  { name: 'Mar', wins: 5, matches: 12 },
  { name: 'Apr', wins: 8, matches: 15 },
  { name: 'May', wins: 6, matches: 11 },
  { name: 'Jun', wins: 9, matches: 14 },
];

export const Dashboard = () => {
  return (
    <div className="container mx-auto px-4 py-12">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-10 gap-4">
        <div className="flex items-center gap-4">
           <div className="w-20 h-20 rounded-full border-2 border-neon-blue p-1 relative group cursor-pointer">
              <div className="absolute inset-0 rounded-full border border-neon-blue opacity-0 group-hover:opacity-100 group-hover:scale-110 transition-all duration-500"></div>
              <img src={MOCK_USER.avatar} alt="Avatar" className="w-full h-full rounded-full object-cover relative z-10" />
           </div>
           <div>
              <h1 className="text-3xl font-display font-bold uppercase tracking-wider">{MOCK_USER.username}</h1>
              <span className="text-neon-purple font-bold text-sm tracking-wider uppercase bg-neon-purple/10 px-2 py-1 rounded border border-neon-purple/20">{MOCK_USER.role} ACCOUNT</span>
           </div>
        </div>
        <div className="flex gap-3">
           {MOCK_USER.role === 'organizer' && (
             <Link to="/create-tournament">
                <Button variant="primary" glow><PlusCircle size={16} /> Create Tournament</Button>
             </Link>
           )}
           <Button variant="outline"><Settings size={16} /> Settings</Button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
         {/* Stats Cards */}
         <div className="lg:col-span-4 grid grid-cols-1 md:grid-cols-4 gap-4">
            
            {/* Wallet Card */}
            <div className="bg-dark-900 border border-gray-800 p-6 flex flex-col items-center justify-center gap-2 hover:-translate-y-2 hover:border-neon-green hover:shadow-[0_0_20px_rgba(10,255,0,0.15)] transition-all duration-300 group relative overflow-hidden animate-fade-in-up" style={{ animationDelay: '0ms', animationFillMode: 'both' }}>
               <div className="absolute inset-0 bg-neon-green/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
               <Wallet className="text-neon-green w-8 h-8 mb-2 transform group-hover:scale-110 group-hover:rotate-[-10deg] transition-all duration-300" />
               <span className="text-gray-400 text-xs uppercase tracking-widest relative z-10 font-bold group-hover:text-neon-green transition-colors">Wallet Balance</span>
               <span className="text-3xl font-display font-bold text-white relative z-10">${MOCK_USER.wallet}</span>
            </div>

            {/* Wins Card */}
            <div className="bg-dark-900 border border-gray-800 p-6 flex flex-col items-center justify-center gap-2 hover:-translate-y-2 hover:border-yellow-400 hover:shadow-[0_0_20px_rgba(250,204,21,0.15)] transition-all duration-300 group relative overflow-hidden animate-fade-in-up" style={{ animationDelay: '100ms', animationFillMode: 'both' }}>
               <div className="absolute inset-0 bg-yellow-400/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
               <Trophy className="text-yellow-400 w-8 h-8 mb-2 transform group-hover:scale-110 group-hover:rotate-[10deg] transition-all duration-300" />
               <span className="text-gray-400 text-xs uppercase tracking-widest relative z-10 font-bold group-hover:text-yellow-400 transition-colors">Tournament Wins</span>
               <span className="text-3xl font-display font-bold text-white relative z-10">12</span>
            </div>

            {/* K/D Card */}
            <div className="bg-dark-900 border border-gray-800 p-6 flex flex-col items-center justify-center gap-2 hover:-translate-y-2 hover:border-neon-pink hover:shadow-[0_0_20px_rgba(255,0,85,0.15)] transition-all duration-300 group relative overflow-hidden animate-fade-in-up" style={{ animationDelay: '200ms', animationFillMode: 'both' }}>
               <div className="absolute inset-0 bg-neon-pink/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
               <Target className="text-neon-pink w-8 h-8 mb-2 transform group-hover:scale-110 transition-all duration-300" />
               <span className="text-gray-400 text-xs uppercase tracking-widest relative z-10 font-bold group-hover:text-neon-pink transition-colors">K/D Ratio</span>
               <span className="text-3xl font-display font-bold text-white relative z-10">3.45</span>
            </div>

            {/* Hours Card */}
            <div className="bg-dark-900 border border-gray-800 p-6 flex flex-col items-center justify-center gap-2 hover:-translate-y-2 hover:border-neon-blue hover:shadow-[0_0_20px_rgba(0,243,255,0.15)] transition-all duration-300 group relative overflow-hidden animate-fade-in-up" style={{ animationDelay: '300ms', animationFillMode: 'both' }}>
               <div className="absolute inset-0 bg-neon-blue/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
               <Clock className="text-neon-blue w-8 h-8 mb-2 transform group-hover:scale-110 group-hover:rotate-[360deg] transition-all duration-700" />
               <span className="text-gray-400 text-xs uppercase tracking-widest relative z-10 font-bold group-hover:text-neon-blue transition-colors">Hours Played</span>
               <span className="text-3xl font-display font-bold text-white relative z-10">1,240</span>
            </div>
         </div>

         {/* Charts */}
         <div className="lg:col-span-3 bg-dark-900 border border-gray-800 p-6 animate-fade-in-up" style={{ animationDelay: '400ms', animationFillMode: 'both' }}>
            <h3 className="font-display font-bold text-lg mb-6 flex items-center gap-2">
              <span className="w-1 h-6 bg-neon-blue block"></span>
              PERFORMANCE HISTORY
            </h3>
            <div className="h-80 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={data}>
                  <defs>
                    <linearGradient id="colorWins" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#00f3ff" stopOpacity={0.3}/>
                      <stop offset="95%" stopColor="#00f3ff" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" vertical={false} />
                  <XAxis dataKey="name" stroke="#64748b" tick={{ fill: '#94a3b8', fontSize: 12 }} axisLine={false} tickLine={false} />
                  <YAxis stroke="#64748b" tick={{ fill: '#94a3b8', fontSize: 12 }} axisLine={false} tickLine={false} />
                  <Tooltip 
                    contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155', borderRadius: '4px' }}
                    itemStyle={{ color: '#00f3ff' }}
                    labelStyle={{ color: '#e2e8f0' }}
                  />
                  <Area type="monotone" dataKey="wins" stroke="#00f3ff" strokeWidth={2} fillOpacity={1} fill="url(#colorWins)" />
                  <Area type="monotone" dataKey="matches" stroke="#64748b" strokeWidth={1} fillOpacity={0} fill="transparent" strokeDasharray="5 5"/>
                </AreaChart>
              </ResponsiveContainer>
            </div>
         </div>

         {/* Recent Activity */}
         <div className="lg:col-span-1 bg-dark-900 border border-gray-800 p-6 animate-fade-in-up" style={{ animationDelay: '500ms', animationFillMode: 'both' }}>
            <h3 className="font-display font-bold text-lg mb-6 flex items-center gap-2">
              <span className="w-1 h-6 bg-neon-purple block"></span>
              RECENT ACTIVITY
            </h3>
            <div className="space-y-6">
               <div className="flex gap-4 border-l-2 border-neon-blue pl-4 group cursor-pointer">
                  <span className="text-xs text-gray-500 group-hover:text-neon-blue transition-colors">2 hrs ago</span>
                  <div>
                     <p className="text-sm font-bold text-white group-hover:translate-x-1 transition-transform">Joined "Neon City Cup"</p>
                     <p className="text-xs text-gray-400">Entry Fee: $10</p>
                  </div>
               </div>
               <div className="flex gap-4 border-l-2 border-neon-purple pl-4 group cursor-pointer">
                  <span className="text-xs text-gray-500 group-hover:text-neon-purple transition-colors">Yesterday</span>
                  <div>
                     <p className="text-sm font-bold text-white group-hover:translate-x-1 transition-transform">Won Match vs Team Liquid</p>
                     <p className="text-xs text-gray-400">Result: 2-0</p>
                  </div>
               </div>
               <div className="flex gap-4 border-l-2 border-gray-700 pl-4 group cursor-pointer hover:border-white transition-colors">
                  <span className="text-xs text-gray-500 group-hover:text-white transition-colors">2 days ago</span>
                  <div>
                     <p className="text-sm font-bold text-white group-hover:translate-x-1 transition-transform">Wallet Deposit</p>
                     <p className="text-xs text-gray-400">Amount: $50.00</p>
                  </div>
               </div>
            </div>
         </div>
      </div>
    </div>
  );
};