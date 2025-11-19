export enum Gender {
  Male = 'male',
  Female = 'female'
}

export enum RoomId {
  Male = 'male',
  Female = 'female',
  Introvert = 'introvert',
  Extrovert = 'extrovert'
}

export interface User {
  id: string;
  name: string;
  email: string;
  password: string; // In a real app, this would be hashed
  gender: Gender;
}

export interface Message {
  id: string;
  roomId: RoomId;
  senderId: string;
  senderName: string;
  content: string;
  timestamp: number;
  isSystem?: boolean;
  isAi?: boolean;
}

export interface RoomConfig {
  id: RoomId;
  name: string;
  description: string;
  allowedGenders: Gender[];
  color: string;
  icon: string; // SVG path data
}
