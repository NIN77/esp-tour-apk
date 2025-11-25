import React from 'react';

const Match: React.FC<{ team1: string; score1: number; team2: string; score2: number; winner?: 1 | 2 }> = ({ team1, score1, team2, score2, winner }) => (
  <div className="bg-dark-800 border border-gray-700 w-48 mb-4 relative">
    <div className={`flex justify-between px-3 py-2 border-b border-gray-700 ${winner === 1 ? 'bg-neon-blue/10 text-neon-blue' : 'text-gray-400'}`}>
      <span className="text-sm font-bold truncate">{team1}</span>
      <span className="font-mono">{score1}</span>
    </div>
    <div className={`flex justify-between px-3 py-2 ${winner === 2 ? 'bg-neon-blue/10 text-neon-blue' : 'text-gray-400'}`}>
      <span className="text-sm font-bold truncate">{team2}</span>
      <span className="font-mono">{score2}</span>
    </div>
  </div>
);

const Connector = () => (
    <div className="w-8 border-t border-r border-gray-600 h-full absolute right-[-2rem] top-1/2 translate-y-[-50%]"></div>
)

export const Bracket = () => {
  return (
    <div className="overflow-x-auto p-8">
      <div className="flex gap-12 min-w-[800px]">
        {/* Quarter Finals */}
        <div className="flex flex-col justify-around">
           <h4 className="text-center text-gray-500 text-xs uppercase mb-4 tracking-widest">Quarter Finals</h4>
           <div className="relative">
             <Match team1="Team Liquid" score1={2} team2="Navi" score2={1} winner={1} />
           </div>
           <div className="relative">
             <Match team1="Fnatic" score1={0} team2="Sentinels" score2={2} winner={2} />
           </div>
           <div className="relative">
             <Match team1="T1" score1={2} team2="DRX" score2={0} winner={1} />
           </div>
           <div className="relative">
             <Match team1="G2" score1={1} team2="Paper Rex" score2={2} winner={2} />
           </div>
        </div>

        {/* Semi Finals */}
        <div className="flex flex-col justify-around pt-12">
            <h4 className="text-center text-gray-500 text-xs uppercase mb-4 tracking-widest">Semi Finals</h4>
            <div className="relative">
                <Match team1="Team Liquid" score1={1} team2="Sentinels" score2={2} winner={2} />
            </div>
            <div className="relative">
                <Match team1="T1" score1={0} team2="Paper Rex" score2={2} winner={2} />
            </div>
        </div>

        {/* Finals */}
        <div className="flex flex-col justify-center pt-24">
             <h4 className="text-center text-gray-500 text-xs uppercase mb-4 tracking-widest">Grand Final</h4>
             <div className="border-2 border-neon-purple shadow-[0_0_20px_rgba(188,19,254,0.3)]">
                <Match team1="Sentinels" score1={3} team2="Paper Rex" score2={1} winner={1} />
             </div>
        </div>
      </div>
    </div>
  );
};