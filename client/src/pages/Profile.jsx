import { useEffect, useState } from 'react';
import { useAuth } from '../context/AuthContext';
import api from '../api/axios';
import { User, Mail, Shield, Calendar, Award, FileText, MessageCircle, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const Profile = () => {
  const { user } = useAuth();
  const [stats, setStats] = useState({ questions: 0, replies: 0, points: 0 });
  const [myPosts, setMyPosts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchUserData = async () => {
      if (!user) return;
      try {
        const [postsRes, statsRes] = await Promise.all([
          api.get(`/posts?user=${user._id}`),
          api.get(`/admin/stats`) // Reuse stats for now or create specific user stats
        ]);
        setMyPosts(postsRes.data.posts.filter(p => p.user_id._id === user._id));
        setStats({
          questions: postsRes.data.posts.filter(p => p.user_id._id === user._id).length,
          replies: 0, // Placeholder until replies API is ready
          points: 10 // Placeholder
        });
      } catch (error) {
        console.error("Failed to fetch profile data");
      } finally {
        setLoading(false);
      }
    };
    fetchUserData();
  }, [user]);

  if (!user) return null;

  return (
    <div className="max-w-5xl mx-auto pb-20">
      <div className="bg-white rounded-[2.5rem] border border-slate-200 overflow-hidden shadow-2xl shadow-slate-200/50">
        <div className="h-48 bg-gradient-to-br from-primary-600 via-indigo-600 to-violet-600 relative overflow-hidden">
           <div className="absolute inset-0 opacity-20" style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)', backgroundSize: '24px 24px' }}></div>
        </div>
        <div className="px-10 pb-10">
          <div className="relative flex justify-between items-end -mt-20 mb-8">
            <div className="relative">
              <div className="w-40 h-40 bg-white rounded-[2rem] p-1.5 shadow-2xl">
                <div className="w-full h-full bg-slate-100 rounded-[1.6rem] flex items-center justify-center overflow-hidden border-4 border-white">
                   {user.profile_picture ? <img src={user.profile_picture} className="w-full h-full object-cover" /> : <User className="w-20 h-20 text-slate-300" />}
                </div>
              </div>
              {user.role === 'admin' && (
                <div className="absolute top-0 -right-2 bg-primary-600 text-white p-2.5 rounded-2xl shadow-xl border-4 border-white">
                  <Shield className="w-6 h-6" />
                </div>
              )}
            </div>
            <div className="flex gap-3 mb-2">
               <button className="btn-primary-outline px-6 py-2.5 rounded-2xl font-bold text-sm">Edit Profile</button>
               {user.role === 'admin' && <Link to="/admin" className="btn-primary px-6 py-2.5 rounded-2xl font-bold text-sm shadow-xl shadow-primary-500/20">Go to Admin Suite</Link>}
            </div>
          </div>

          <div className="mb-10">
            <h1 className="text-4xl font-black text-slate-900 tracking-tight">@{user.username}</h1>
            <p className="text-slate-500 font-semibold text-lg">{user.full_name}</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
            {[
              { icon: FileText, label: 'Questions', value: stats.questions, color: 'text-primary-600', bg: 'bg-primary-50' },
              { icon: MessageCircle, label: 'Replies', value: stats.replies, color: 'text-indigo-600', bg: 'bg-indigo-50' },
              { icon: Award, label: 'Points', value: stats.points, color: 'text-amber-600', bg: 'bg-amber-50' }
            ].map((item, i) => (
              <div key={i} className={`p-8 rounded-[2rem] border-2 border-transparent hover:border-slate-100 transition-all group`}>
                <div className={`${item.bg} w-14 h-14 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform`}>
                  <item.icon className={item.color} />
                </div>
                <p className="text-4xl font-black text-slate-900 mb-1">{item.value}</p>
                <p className="text-sm text-slate-400 uppercase font-black tracking-widest">{item.label}</p>
              </div>
            ))}
          </div>

          <div className="border-t border-slate-100 pt-10">
            <div className="flex items-center justify-between mb-8">
              <h2 className="text-2xl font-black text-slate-900">Your Recent Activity</h2>
              <Link to="/create-post" className="text-sm font-bold text-primary-600 hover:underline">Ask new question</Link>
            </div>

            <div className="space-y-4">
              {loading ? (
                <div className="py-20 text-center text-slate-400 font-bold uppercase tracking-widest animate-pulse">Loading Activity...</div>
              ) : myPosts.length === 0 ? (
                <div className="p-12 text-center bg-slate-50 rounded-[2rem] border-2 border-dashed border-slate-200">
                  <p className="text-slate-500 font-bold mb-4">You haven't asked any questions yet.</p>
                  <Link to="/create-post" className="btn-primary px-8 py-3 rounded-2xl">Ask Your First Question</Link>
                </div>
              ) : (
                myPosts.map(post => (
                  <Link key={post._id} to={`/post/${post._id}`} className="block p-6 hover:bg-slate-50 rounded-[1.5rem] border border-transparent hover:border-slate-100 transition-all group">
                    <div className="flex items-center justify-between">
                      <div>
                        <h3 className="font-bold text-slate-800 text-lg mb-1 group-hover:text-primary-600 transition-colors uppercase">{post.title}</h3>
                        <div className="flex items-center gap-3">
                          <span className="text-xs text-slate-400 font-bold">{new Date(post.createdAt).toLocaleDateString()}</span>
                          <span className="w-1 h-1 bg-slate-200 rounded-full"></span>
                          <span className="text-xs text-primary-600 font-black">{post.tags?.join(', ')}</span>
                        </div>
                      </div>
                      <ArrowRight className="w-5 h-5 text-slate-300 group-hover:text-primary-600 group-hover:translate-x-1 transition-all" />
                    </div>
                  </Link>
                ))
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;
