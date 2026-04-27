import { useAuth } from '../context/AuthContext';
import { User, Mail, Shield, Calendar, Award, FileText, MessageCircle } from 'lucide-react';

const Profile = () => {
  const { user } = useAuth();

  if (!user) return null;

  return (
    <div className="max-w-4xl mx-auto">
      <div className="bg-white rounded-3xl border border-slate-200 overflow-hidden shadow-sm">
        <div className="h-48 bg-gradient-to-r from-primary-600 to-indigo-600" />
        <div className="px-8 pb-8">
          <div className="relative flex justify-between items-end -mt-16 mb-8">
            <div className="relative">
              <div className="w-32 h-32 bg-white rounded-3xl p-1 shadow-xl">
                <div className="w-full h-full bg-slate-100 rounded-2xl flex items-center justify-center overflow-hidden">
                   {user.profile_picture ? <img src={user.profile_picture} className="w-full h-full object-cover" /> : <User className="w-16 h-16 text-slate-300" />}
                </div>
              </div>
              {user.role === 'admin' && (
                <div className="absolute -top-2 -right-2 bg-indigo-600 text-white p-2 rounded-xl shadow-lg border-2 border-white">
                  <Shield className="w-5 h-5" />
                </div>
              )}
            </div>
            
            <button className="btn-primary disabled:opacity-50" disabled>Edit Profile</button>
          </div>

          <div className="mb-8">
            <h1 className="text-3xl font-black text-slate-900">@{user.username}</h1>
            <p className="text-slate-500 font-medium">{user.full_name}</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
            <div className="flex items-center gap-3 p-4 bg-slate-50 rounded-2xl">
              <Mail className="text-slate-400 w-5 h-5" />
              <div>
                <p className="text-[10px] uppercase font-black text-slate-400 tracking-widest">Email Address</p>
                <p className="text-slate-700 font-bold">{user.email}</p>
              </div>
            </div>
            <div className="flex items-center gap-3 p-4 bg-slate-50 rounded-2xl">
              <Calendar className="text-slate-400 w-5 h-5" />
              <div>
                <p className="text-[10px] uppercase font-black text-slate-400 tracking-widest">Member Since</p>
                <p className="text-slate-700 font-bold">April 2026</p>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-6">
            <div className="text-center p-6 border border-slate-100 rounded-3xl">
               <FileText className="w-8 h-8 text-primary-500 mx-auto mb-2" />
               <p className="text-2xl font-black text-slate-900">0</p>
               <p className="text-xs text-slate-500 uppercase font-bold">Questions</p>
            </div>
            <div className="text-center p-6 border border-slate-100 rounded-3xl">
               <MessageCircle className="w-8 h-8 text-indigo-500 mx-auto mb-2" />
               <p className="text-2xl font-black text-slate-900">0</p>
               <p className="text-xs text-slate-500 uppercase font-bold">Replies</p>
            </div>
            <div className="text-center p-6 border border-slate-100 rounded-3xl">
               <Award className="w-8 h-8 text-amber-500 mx-auto mb-2" />
               <p className="text-2xl font-black text-slate-900">0</p>
               <p className="text-xs text-slate-500 uppercase font-bold">Points</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;
