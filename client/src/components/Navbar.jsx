import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useNotifications } from '../context/NotificationContext';
import { Bell, User, LogOut, Shield, PlusCircle, Search } from 'lucide-react';
import { useState } from 'react';

const Navbar = () => {
  const { user, logout } = useAuth();
  const { unreadCount, notifications, markRead } = useNotifications();
  const [showNotifs, setShowNotifs] = useState(false);
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <nav className="bg-white border-b border-slate-200 sticky top-0 z-50">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        <Link to="/" className="text-2xl font-bold text-primary-600 flex items-center gap-2">
          <div className="w-8 h-8 bg-primary-600 rounded-lg flex items-center justify-center text-white text-lg">D</div>
          DevFlow
        </Link>

        <div className="flex-1 max-w-md mx-8 hidden md:block">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 w-4 h-4" />
            <input 
              type="text" 
              placeholder="Search questions..." 
              className="w-full bg-slate-100 border-none rounded-full py-2 pl-10 pr-4 focus:ring-2 focus:ring-primary-500 outline-none transition-all"
            />
          </div>
        </div>

        <div className="flex items-center gap-4">
          {user ? (
            <>
              <Link to="/create-post" className="btn-primary flex items-center gap-2">
                <PlusCircle className="w-4 h-4" />
                <span className="hidden sm:inline">Ask Question</span>
              </Link>

              <div className="relative">
                <button 
                  onClick={() => setShowNotifs(!showNotifs)}
                  className="p-2 hover:bg-slate-100 rounded-full relative transition-colors"
                >
                  <Bell className="w-6 h-6 text-slate-600" />
                  {unreadCount > 0 && (
                    <span className="absolute top-1 right-1 bg-red-500 text-white text-[10px] w-4 h-4 flex items-center justify-center rounded-full">
                      {unreadCount}
                    </span>
                  )}
                </button>

                {showNotifs && (
                  <div className="absolute right-0 mt-2 w-80 bg-white rounded-xl shadow-2xl border border-slate-200 py-2 animate-in fade-in zoom-in duration-200">
                    <div className="px-4 py-2 border-b border-slate-100 font-semibold flex justify-between">
                      Notifications
                      <button className="text-xs text-primary-600 hover:underline">Mark all read</button>
                    </div>
                    <div className="max-h-96 overflow-y-auto">
                      {notifications.length === 0 ? (
                        <div className="px-4 py-8 text-center text-slate-500 text-sm">No notifications yet</div>
                      ) : (
                        notifications.map(n => (
                          <div 
                            key={n._id} 
                            onClick={() => { markRead(n._id); setShowNotifs(false); }}
                            className={`px-4 py-3 hover:bg-slate-50 cursor-pointer border-b border-slate-50 last:border-none ${!n.is_read ? 'bg-primary-50/50' : ''}`}
                          >
                            <p className="text-sm text-slate-800">{n.message}</p>
                            <span className="text-[10px] text-slate-400 mt-1 block">{new Date(n.createdAt).toLocaleString()}</span>
                          </div>
                        ))
                      )}
                    </div>
                  </div>
                )}
              </div>

              {user.role === 'admin' && (
                <Link to="/admin" className="flex items-center gap-2 px-3 py-2 bg-primary-50 text-primary-700 rounded-xl hover:bg-primary-100 transition-all font-bold text-sm" title="Admin Panel">
                  <Shield className="w-5 h-5" />
                  <span>Admin Panel</span>
                </Link>
              )}

              <div className="flex items-center gap-3 pl-2 border-l border-slate-200">
                <Link to="/profile" className="flex items-center gap-3 hover:bg-slate-50 p-1 pr-3 rounded-full transition-all">
                  <div className="w-9 h-9 bg-slate-200 rounded-full flex items-center justify-center overflow-hidden border-2 border-white shadow-sm">
                    {user.profile_picture ? <img src={user.profile_picture} alt="" /> : <User className="w-5 h-5 text-slate-500" />}
                  </div>
                  <div className="flex flex-col text-left">
                    <span className="text-xs text-slate-400 font-bold uppercase tracking-tighter">Account</span>
                    <span className="text-sm font-black text-slate-900 -mt-1">{user.username}</span>
                  </div>
                </Link>
                <button onClick={handleLogout} className="p-2 hover:bg-red-50 text-red-500 rounded-xl transition-colors" title="Logout">
                  <LogOut className="w-5 h-5" />
                </button>
              </div>
            </>
          ) : (
            <div className="flex items-center gap-2">
              <Link to="/login" className="px-4 py-2 text-slate-600 hover:text-primary-600 font-medium">Login</Link>
              <Link to="/register" className="btn-primary">Sign Up</Link>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
