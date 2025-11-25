import { Game, Tournament, User } from './types';
import { Swords, Crosshair, Zap, Ghost, Skull } from 'lucide-react';

export const GAMES: Game[] = [
  { id: 'pubg', name: 'PUBG Mobile', icon: 'scope', color: 'text-amber-500' },
  { id: 'val', name: 'Valorant', icon: 'zap', color: 'text-rose-500' },
  { id: 'codm', name: 'Call of Duty', icon: 'crosshair', color: 'text-emerald-500' },
  { id: 'ff', name: 'Free Fire', icon: 'flame', color: 'text-orange-500' },
  { id: 'mlbb', name: 'Mobile Legends', icon: 'sword', color: 'text-blue-500' },
];

export const TOURNAMENTS: Tournament[] = [
  {
    id: 't1',
    title: 'Neon City Showdown',
    gameId: 'val',
    prizePool: 5000,
    entryFee: 10,
    startTime: '2024-06-15T18:00:00',
    status: 'Upcoming',
    registeredTeams: 24,
    maxTeams: 32,
    image: 'https://picsum.photos/id/1/800/400',
    format: 'Squad',
  },
  {
    id: 't2',
    title: 'Battle Royale Blitz',
    gameId: 'pubg',
    prizePool: 2000,
    entryFee: 5,
    startTime: '2024-06-12T20:00:00',
    status: 'Ongoing',
    registeredTeams: 64,
    maxTeams: 64,
    image: 'https://picsum.photos/id/2/800/400',
    format: 'Squad',
  },
  {
    id: 't3',
    title: 'Sniper Elite Cup',
    gameId: 'codm',
    prizePool: 1000,
    entryFee: 0,
    startTime: '2024-06-10T15:00:00',
    status: 'Completed',
    registeredTeams: 16,
    maxTeams: 16,
    image: 'https://picsum.photos/id/3/800/400',
    format: 'Solo',
  },
  {
    id: 't4',
    title: 'Mythic Glory Runs',
    gameId: 'mlbb',
    prizePool: 3500,
    entryFee: 20,
    startTime: '2024-06-20T19:00:00',
    status: 'Upcoming',
    registeredTeams: 8,
    maxTeams: 16,
    image: 'https://picsum.photos/id/4/800/400',
    format: 'Squad',
  },
];

export const MOCK_USER: User = {
  id: 'u1',
  username: 'CyberNinja',
  avatar: 'https://picsum.photos/id/64/200/200',
  role: 'organizer', // Toggle this to 'player' to see player view
  wallet: 150.00
};