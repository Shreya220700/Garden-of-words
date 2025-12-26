import React from 'react';
import { Users, Trophy, Star } from 'lucide-react';

const FRIENDS_DATA = [
  { id: 1, name: "Sakura_03", level: 12, blooms: 45, status: "Planting...", avatarBg: "bg-pink-700" },
  { id: 2, name: "GreenThumb", level: 8, blooms: 23, status: "Watering", avatarBg: "bg-emerald-700" },
  { id: 3, name: "WordWiz", level: 24, blooms: 108, status: "Sleeping", avatarBg: "bg-blue-700" },
];

const OrnateBorder = () => (
  <>
    <div className="absolute top-0 left-0 w-4 h-4 border-t-4 border-l-4 border-amber-600/50"></div>
    <div className="absolute top-0 right-0 w-4 h-4 border-t-4 border-r-4 border-amber-600/50"></div>
    <div className="absolute bottom-0 left-0 w-4 h-4 border-b-4 border-l-4 border-amber-600/50"></div>
    <div className="absolute bottom-0 right-0 w-4 h-4 border-b-4 border-r-4 border-amber-600/50"></div>
  </>
);

const WoodenSign = ({ title, subtitle }) => (
  <div className="relative mx-auto max-w-lg text-center mb-4 group z-20">
    <div className="absolute -top-16 left-12 w-[2px] h-16 bg-amber-900/50"></div>
    <div className="absolute -top-16 right-12 w-[2px] h-16 bg-amber-900/50"></div>
    <div className="relative bg-[#3e2723] border-4 border-[#1a100e] p-4 shadow-[0px_10px_20px_rgba(0,0,0,0.5)] transform transition-transform group-hover:translate-y-1 rounded-sm">
      <div className="absolute inset-0 border border-[#5d4037] m-1"></div>
      <div className="absolute top-2 left-2 w-2 h-2 bg-stone-500 rounded-full"></div>
      <div className="absolute top-2 right-2 w-2 h-2 bg-stone-500 rounded-full"></div>
      <h2 className="text-xl font-bold text-[#ffecb3] font-['Press_Start_2P'] drop-shadow-[2px_2px_0_#1a100e] mb-2 leading-relaxed tracking-wider">{title}</h2>
      {subtitle && <div className="inline-block bg-[#1a100e]/50 px-3 py-1 border border-[#5d4037]"><p className="text-[#ffe082] font-['VT323'] text-lg uppercase tracking-[0.2em]">{subtitle}</p></div>}
    </div>
  </div>
);

export default function FriendsView() {
  return (
    <div className="animate-in fade-in slide-in-from-bottom-4 duration-300 max-w-4xl mx-auto px-4">
      <WoodenSign title="Guild Members" subtitle="FRIENDS & RIVALS" />
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {FRIENDS_DATA.map((friend) => (
          <div 
            key={friend.id}
            className="bg-[#1a1512] border-4 border-[#251614] shadow-2xl relative overflow-hidden group hover:border-emerald-600 transition-all duration-300"
          >
            <div className="bg-[#2d1b18] border-2 border-[#5d4037] p-6 relative">
              <OrnateBorder />
              
              {/* Avatar */}
              <div className="flex flex-col items-center mb-4">
                <div className={`w-20 h-20 ${friend.avatarBg} border-4 border-[#1a100e] rounded-full flex items-center justify-center text-3xl mb-3 shadow-inner relative overflow-hidden`}>
                  <div className="absolute inset-0 bg-gradient-to-br from-white/20 to-transparent"></div>
                  <span className="relative z-10">🌱</span>
                </div>
                
                {/* Name */}
                <h3 className="text-lg font-bold text-[#ffecb3] font-['Press_Start_2P'] mb-2 text-center">
                  {friend.name}
                </h3>
                
                {/* Status Badge */}
                <div className="px-3 py-1 bg-[#1a100e] border border-[#3e2723] mb-4">
                  <p className="text-[#a1887f] font-['VT323'] text-lg">{friend.status}</p>
                </div>
              </div>
              
              {/* Stats Grid */}
              <div className="grid grid-cols-2 gap-3 mb-4">
                <div className="bg-[#1a1512] p-3 text-center border border-[#3e2723]">
                  <div className="flex items-center justify-center gap-1 mb-1">
                    <Trophy size={16} className="text-amber-400" />
                  </div>
                  <div className="text-lg font-bold text-emerald-400 font-['Press_Start_2P']">{friend.level}</div>
                  <div className="text-[10px] text-[#8d6e63] uppercase font-['Press_Start_2P'] mt-1">Level</div>
                </div>
                
                <div className="bg-[#1a1512] p-3 text-center border border-[#3e2723]">
                  <div className="flex items-center justify-center gap-1 mb-1">
                    <Star size={16} className="text-pink-400" />
                  </div>
                  <div className="text-lg font-bold text-emerald-400 font-['Press_Start_2P']">{friend.blooms}</div>
                  <div className="text-[10px] text-[#8d6e63] uppercase font-['Press_Start_2P'] mt-1">Blooms</div>
                </div>
              </div>
              
              {/* Decorative Bottom */}
              <div className="absolute bottom-0 left-0 right-0 h-2 bg-gradient-to-r from-transparent via-[#3e2723] to-transparent"></div>
            </div>
          </div>
        ))}
      </div>
      
      {/* Empty State Message */}
      <div className="mt-8 text-center">
        <div className="bg-[#1a1512] border-2 border-[#3e2723] p-4 inline-block">
          <p className="text-[#a1887f] font-['VT323'] text-xl">
            More gardeners will appear as you progress...
          </p>
        </div>
      </div>
    </div>
  );
}
