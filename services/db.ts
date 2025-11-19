import { User, Message, RoomId } from '../types';

// NOTE: In a real production environment, this file would be replaced by API calls 
// to a Node.js/Express backend connected to MongoDB Atlas.
// Since this is a client-side only demo, we use localStorage to persist data.

const USERS_KEY = 'genderchat_users';
const MESSAGES_KEY = 'genderchat_messages';

export const db = {
  // --- User Operations ---
  async createUser(user: Omit<User, 'id'>): Promise<User> {
    // Simulate network delay
    await new Promise(resolve => setTimeout(resolve, 500));
    
    const users = this.getUsers();
    if (users.find(u => u.email === user.email)) {
      throw new Error('Email already registered');
    }

    const newUser: User = { ...user, id: crypto.randomUUID() };
    users.push(newUser);
    localStorage.setItem(USERS_KEY, JSON.stringify(users));
    return newUser;
  },

  async findUserByEmail(email: string): Promise<User | undefined> {
    await new Promise(resolve => setTimeout(resolve, 300));
    const users = this.getUsers();
    return users.find(u => u.email === email);
  },

  getUsers(): User[] {
    const data = localStorage.getItem(USERS_KEY);
    return data ? JSON.parse(data) : [];
  },

  // --- Message Operations ---
  async getMessages(roomId: RoomId): Promise<Message[]> {
    const data = localStorage.getItem(MESSAGES_KEY);
    const allMessages: Message[] = data ? JSON.parse(data) : [];
    return allMessages.filter(m => m.roomId === roomId).sort((a, b) => a.timestamp - b.timestamp);
  },

  async createMessage(message: Omit<Message, 'id' | 'timestamp'>): Promise<Message> {
    const data = localStorage.getItem(MESSAGES_KEY);
    const allMessages: Message[] = data ? JSON.parse(data) : [];
    
    const newMessage: Message = {
      ...message,
      id: crypto.randomUUID(),
      timestamp: Date.now()
    };
    
    allMessages.push(newMessage);
    localStorage.setItem(MESSAGES_KEY, JSON.stringify(allMessages));
    return newMessage;
  }
};
