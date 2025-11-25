export interface Game {
  id: string;
  name: string;
  icon: string;
  color: string;
}

export interface Team {
  id: string;
  name: string;
  logo: string;
  members: string[];
}

export interface Tournament {
  id: string;
  title: string;
  gameId: string;
  prizePool: number;
  entryFee: number;
  startTime: string;
  status: 'Upcoming' | 'Ongoing' | 'Completed';
  registeredTeams: number;
  maxTeams: number;
  image: string;
  format: 'Solo' | 'Duo' | 'Squad';
}

export interface User {
  id: string;
  username: string;
  avatar: string;
  role: 'player' | 'organizer' | 'admin';
  wallet: number;
}