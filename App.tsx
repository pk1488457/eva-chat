import React, { useState, useEffect, useRef } from 'react';
import { Gender, RoomId, User, Message } from './types';
import { db } from './services/db';
import { Icons } from './components/Icons';

// --- Components (Internal to avoid file explosion, but modular in structure) ---

// 1. Auth - Login
interface LoginProps {
  onLogin: (user: User) => void;
  onSwitchToRegister: () => void;
}
const Login: React.FC<LoginProps> = ({ onLogin, onSwitchToRegister }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const user = await db.findUserByEmail(email);
      if (user && user.password === password) {
        onLogin(user);
      } else {
        setError('Invalid email or password');
      }
    } catch (err) {
      setError('Login failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-900 p-4">
      <div className="w-full max-w-md bg-slate-800 rounded-2xl shadow-xl p-8 border border-slate-700">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-white mb-2">Welcome Back</h1>
          <p className="text-slate-400">Sign in to access your chat rooms</p>
        </div>
        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label className="block text-sm font-medium text-slate-300 mb-1">Email</label>
            <input
              type="email"
              required
              className="w-full bg-slate-900 border border-slate-700 rounded-lg px-4 py-3 text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-300 mb-1">Password</label>
            <input
              type="password"
              required
              className="w-full bg-slate-900 border border-slate-700 rounded-lg px-4 py-3 text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>
          {error && <p className="text-red-500 text-sm text-center">{error}</p>}
          <button
            type="submit"
            disabled={loading}
            className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 rounded-lg transition duration-200 disabled:opacity-50"
          >
            {loading ? 'Signing In...' : 'Sign In'}
          </button>
        </form>
        <p className="mt-6 text-center text-slate-400">
          Don't have an account?{' '}
          <button onClick={onSwitchToRegister} className="text-blue-400 hover:text-blue-300 font-medium">
            Register
          </button>
        </p>
      </div>
    </div>
  );
};

// 2. Auth - Register
interface RegisterProps {
  onRegister: (user: User) => void;
  onSwitchToLogin: () => void;
}
const Register: React.FC<RegisterProps> = ({ onRegister, onSwitchToLogin }) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [gender, setGender] = useState<Gender | ''>('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!gender) {
      setError('Please select your gender');
      return;
    }
    setError('');
    setLoading(true);
    try {
      const newUser = await db.createUser({ name, email, password, gender });
      onRegister(newUser);
    } catch (err: any) {
      setError(err.message || 'Registration failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-900 p-4">
      <div className="w-full max-w-md bg-slate-800 rounded-2xl shadow-xl p-8 border border-slate-700">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-white mb-2">Create Account</h1>
          <p className="text-slate-400">Join the community</p>
        </div>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-slate-300 mb-1">Name</label>
            <input
              type="text"
              required
              className="w-full bg-slate-900 border border-slate-700 rounded-lg px-4 py-3 text-white focus:ring-2 focus:ring-purple-500 focus:border-transparent outline-none"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-300 mb-1">Email</label>
            <input
              type="email"
              required
              className="w-full bg-slate-900 border border-slate-700 rounded-lg px-4 py-3 text-white focus:ring-2 focus:ring-purple-500 focus:border-transparent outline-none"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-300 mb-1">Password</label>
            <input
              type="password"
              required
              className="w-full bg-slate-900 border border-slate-700 rounded-lg px-4 py-3 text-white focus:ring-2 focus:ring-purple-500 focus:border-transparent outline-none"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-300 mb-2">Gender</label>
            <div className="grid grid-cols-2 gap-4">
              <button
                type="button"
                onClick={() => setGender(Gender.Male)}
                className={`flex items-center justify-center p-3 rounded-lg border ${gender === Gender.Male ? 'bg-blue-600 border-blue-600 text-white' : 'bg-slate-900 border-slate-700 text-slate-400 hover:border-slate-500'}`}
              >
                <span className="mr-2"><Icons.Male /></span> Male
              </button>
              <button
                type="button"
                onClick={() => setGender(Gender.Female)}
                className={`flex items-center justify-center p-3 rounded-lg border ${gender === Gender.Female ? 'bg-pink-600 border-pink-600 text-white' : 'bg-slate-900 border-slate-700 text-slate-400 hover:border-slate-500'}`}
              >
                <span className="mr-2"><Icons.Female /></span> Female
              </button>
            </div>
          </div>
          {error && <p className="text-red-500 text-sm text-center">{error}</p>}
          <button
            type="submit"
            disabled={loading}
            className="w-full bg-purple-600 hover:bg-purple-700 text-white font-bold py-3 rounded-lg transition duration-200 mt-4 disabled:opacity-50"
          >
            {loading ? 'Creating Account...' : 'Sign Up'}
          </button>
        </form>
        <p className="mt-6 text-center text-slate-400">
          Already have an account?{' '}
          <button onClick={onSwitchToLogin} className="text-purple-400 hover:text-purple-300 font-medium">
            Sign In
          </button>
        </p>
      </div>
    </div>
  );
};

// 3. Room Selection
interface RoomSelectionProps {
  user: User;
  onSelectRoom: (roomId: RoomId) => void;
  onLogout: () => void;
}

const RoomSelection: React.FC<RoomSelectionProps> = ({ user, onSelectRoom, onLogout }) => {
  const getAccessibleRooms = () => {
    const commonRooms = [RoomId.Introvert, RoomId.Extrovert];
    if (user.gender === Gender.Male) return [RoomId.Male, ...commonRooms];
    if (user.gender === Gender.Female) return [RoomId.Female, ...commonRooms];
    return commonRooms;
  };

  const rooms = getAccessibleRooms();

  const getRoomDetails = (id: RoomId) => {
    switch (id) {
      case RoomId.Male: return { title: 'Male Lounge', color: 'bg-blue-600', icon: <Icons.Male />, desc: 'A space for guys to chat.' };
      case RoomId.Female: return { title: 'Female Lounge', color: 'bg-pink-600', icon: <Icons.Female />, desc: 'A space for ladies to chat.' };
      case RoomId.Introvert: return { title: 'Introvert Corner', color: 'bg-emerald-600', icon: <Icons.Introvert />, desc: 'Quiet, meaningful conversations.' };
      case RoomId.Extrovert: return { title: 'Extrovert Central', color: 'bg-orange-500', icon: <Icons.Extrovert />, desc: 'High energy, fun vibes only!' };
    }
  };

  return (
    <div className="min-h-screen bg-slate-900 text-white">
      <header className="bg-slate-800 border-b border-slate-700 p-4 flex justify-between items-center sticky top-0 z-10">
        <div className="flex items-center gap-3">
          <div className={`w-10 h-10 rounded-full flex items-center justify-center text-lg font-bold ${user.gender === Gender.Male ? 'bg-blue-500' : 'bg-pink-500'}`}>
            {user.name.charAt(0).toUpperCase()}
          </div>
          <div>
            <h2 className="font-semibold">{user.name}</h2>
            <p className="text-xs text-slate-400 capitalize">{user.gender}</p>
          </div>
        </div>
        <button onClick={onLogout} className="p-2 hover:bg-slate-700 rounded-full transition text-slate-400 hover:text-white" title="Sign Out">
          <Icons.LogOut />
        </button>
      </header>
      
      <main className="p-6 max-w-5xl mx-auto">
        <h1 className="text-2xl font-bold mb-6 text-center">Choose a Room</h1>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {rooms.map(roomId => {
            const details = getRoomDetails(roomId);
            return (
              <button
                key={roomId}
                onClick={() => onSelectRoom(roomId)}
                className="group relative overflow-hidden bg-slate-800 hover:bg-slate-750 border border-slate-700 hover:border-slate-500 rounded-2xl p-6 text-left transition-all duration-300 transform hover:-translate-y-1 hover:shadow-2xl"
              >
                <div className={`absolute top-0 right-0 p-3 opacity-10 group-hover:opacity-20 transition-opacity scale-150`}>
                  {details.icon}
                </div>
                <div className={`w-12 h-12 rounded-lg ${details.color} flex items-center justify-center mb-4 text-white shadow-lg`}>
                  {details.icon}
                </div>
                <h3 className="text-xl font-bold mb-2">{details.title}</h3>
                <p className="text-slate-400 text-sm">{details.desc}</p>
                <div className="mt-4 flex items-center text-sm text-slate-300 font-medium opacity-0 group-hover:opacity-100 transition-opacity">
                  Enter Room 
                </div>
              </button>
            );
          })}
        </div>
        <div className="mt-12 text-center text-slate-500 text-sm">
           Database simulated via MongoDB Atlas styles (LocalStorage).
        </div>
      </main>
    </div>
  );
};

// 4. Chat Room
interface ChatRoomProps {
  roomId: RoomId;
  user: User;
  onBack: () => void;
}

const ChatRoom: React.FC<ChatRoomProps> = ({ roomId, user, onBack }) => {
  const [messages, setMessages] = useState<Message[]>([]);
  const [inputText, setInputText] = useState('');
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const loadMessages = async () => {
    const msgs = await db.getMessages(roomId);
    setMessages(msgs);
  };

  useEffect(() => {
    loadMessages();
    // Poll faster for real-time feel between tabs/users
    const interval = setInterval(loadMessages, 1000);
    return () => clearInterval(interval);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [roomId]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleSend = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputText.trim()) return;

    const text = inputText;
    setInputText('');

    // 1. Optimistic Update
    const tempId = Date.now().toString();
    const userMsg: Message = {
      id: tempId,
      roomId,
      senderId: user.id,
      senderName: user.name,
      content: text,
      timestamp: Date.now()
    };
    setMessages(prev => [...prev, userMsg]);

    // 2. Save to DB
    await db.createMessage({
      roomId,
      senderId: user.id,
      senderName: user.name,
      content: text
    });
  };

  const getRoomTitle = () => {
     switch (roomId) {
      case RoomId.Male: return 'Male Lounge';
      case RoomId.Female: return 'Female Lounge';
      case RoomId.Introvert: return 'Introvert Corner';
      case RoomId.Extrovert: return 'Extrovert Central';
    }
  };

  return (
    <div className="flex flex-col h-screen bg-slate-950">
      <div className="bg-slate-800 border-b border-slate-700 p-4 flex items-center shadow-md z-10">
        <button onClick={onBack} className="mr-4 p-2 hover:bg-slate-700 rounded-full text-slate-300 transition">
          <Icons.ArrowLeft />
        </button>
        <div>
          <h2 className="text-white font-bold text-lg flex items-center gap-2">
            {getRoomTitle()}
            <span className="text-xs font-normal px-2 py-0.5 bg-green-900 text-green-300 rounded-full border border-green-700">Live</span>
          </h2>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto p-4 space-y-4 custom-scrollbar">
        {messages.map((msg) => {
          const isMe = msg.senderId === user.id;
          
          return (
            <div key={msg.id} className={`flex w-full ${isMe ? 'justify-end' : 'justify-start'}`}>
              <div className={`max-w-[80%] md:max-w-[60%] flex ${isMe ? 'flex-row-reverse' : 'flex-row'} gap-2 items-end`}>
                {!isMe && (
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0 bg-slate-600 text-slate-200`}>
                    {msg.senderName.charAt(0).toUpperCase()}
                  </div>
                )}
                
                <div className={`flex flex-col ${isMe ? 'items-end' : 'items-start'}`}>
                  {!isMe && <span className="text-xs text-slate-400 ml-1 mb-1">{msg.senderName}</span>}
                  
                  <div className={`px-4 py-2 rounded-2xl shadow-sm text-sm leading-relaxed
                    ${isMe 
                      ? 'bg-blue-600 text-white rounded-br-none' 
                      : 'bg-slate-800 text-slate-200 border border-slate-700 rounded-bl-none'
                    }`}>
                    {msg.content}
                  </div>
                  <span className="text-[10px] text-slate-600 mt-1 mx-1">
                    {new Date(msg.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                  </span>
                </div>
              </div>
            </div>
          );
        })}
        <div ref={messagesEndRef} />
      </div>

      <div className="bg-slate-900 border-t border-slate-800 p-4">
        <form onSubmit={handleSend} className="flex items-center gap-2 max-w-4xl mx-auto">
          <input
            type="text"
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            placeholder={`Message ${getRoomTitle()}...`}
            className="flex-1 bg-slate-800 text-white border border-slate-700 rounded-full px-6 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
          <button 
            type="submit"
            disabled={!inputText.trim()}
            className="p-3 bg-blue-600 hover:bg-blue-700 disabled:bg-slate-700 disabled:text-slate-500 text-white rounded-full transition shadow-lg"
          >
            <Icons.Send />
          </button>
        </form>
      </div>
    </div>
  );
};

// --- Main App Component ---

const App: React.FC = () => {
  const [view, setView] = useState<'login' | 'register' | 'rooms' | 'chat'>('login');
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [currentRoom, setCurrentRoom] = useState<RoomId | null>(null);

  // Check for existing session on mount (optional, simplified for this demo)
  useEffect(() => {
    const savedUser = localStorage.getItem('genderchat_current_user');
    if (savedUser) {
      setCurrentUser(JSON.parse(savedUser));
      setView('rooms');
    }
  }, []);

  const handleLogin = (user: User) => {
    setCurrentUser(user);
    localStorage.setItem('genderchat_current_user', JSON.stringify(user));
    setView('rooms');
  };

  const handleRegister = (user: User) => {
    setCurrentUser(user);
    localStorage.setItem('genderchat_current_user', JSON.stringify(user));
    setView('rooms');
  };

  const handleLogout = () => {
    setCurrentUser(null);
    setCurrentRoom(null);
    localStorage.removeItem('genderchat_current_user');
    setView('login');
  };

  const handleRoomSelect = (roomId: RoomId) => {
    setCurrentRoom(roomId);
    setView('chat');
  };

  const handleBackToRooms = () => {
    setCurrentRoom(null);
    setView('rooms');
  };

  return (
    <div className="bg-slate-950 min-h-screen font-sans text-slate-200">
      {view === 'login' && (
        <Login 
          onLogin={handleLogin} 
          onSwitchToRegister={() => setView('register')} 
        />
      )}
      
      {view === 'register' && (
        <Register 
          onRegister={handleRegister} 
          onSwitchToLogin={() => setView('login')} 
        />
      )}

      {view === 'rooms' && currentUser && (
        <RoomSelection 
          user={currentUser} 
          onSelectRoom={handleRoomSelect}
          onLogout={handleLogout}
        />
      )}

      {view === 'chat' && currentUser && currentRoom && (
        <ChatRoom 
          roomId={currentRoom} 
          user={currentUser} 
          onBack={handleBackToRooms} 
        />
      )}
    </div>
  );
};

export default App;