import { useState, useEffect } from 'react';
import api from '../api/axios';
import { Link } from 'react-router-dom';
import { MessageSquare, Eye, Clock, Tag, ChevronRight, LayoutGrid, List } from 'lucide-react';
import { formatDistanceToNow } from 'date-fns';

const Home = () => {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [sortBy, setSortBy] = useState('createdAt');

  const fetchPosts = async () => {
    setLoading(true);
    try {
      const { data } = await api.get(`/posts?page=${page}&sortBy=${sortBy}`);
      setPosts(data.posts);
      setTotalPages(data.pages);
    } catch (error) {
      console.error("Failed to fetch posts");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPosts();
  }, [page, sortBy]);

  return (
    <div className="max-w-5xl mx-auto">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
        <div>
          <h1 className="text-3xl font-bold text-slate-900 mb-2">Explore Questions</h1>
          <p className="text-slate-500">Discover and share knowledge with fellow developers.</p>
        </div>
        
        <div className="flex items-center gap-2 bg-white p-1 rounded-lg border border-slate-200">
          <button 
            onClick={() => setSortBy('createdAt')}
            className={`px-4 py-2 rounded-md text-sm font-medium transition-all ${sortBy === 'createdAt' ? 'bg-primary-600 text-white shadow-md' : 'text-slate-600 hover:bg-slate-50'}`}
          >
            Latest
          </button>
          <button 
            onClick={() => setSortBy('view_count')}
            className={`px-4 py-2 rounded-md text-sm font-medium transition-all ${sortBy === 'view_count' ? 'bg-primary-600 text-white shadow-md' : 'text-slate-600 hover:bg-slate-50'}`}
          >
            Trending
          </button>
          <button 
            onClick={() => setSortBy('reply_count')}
            className={`px-4 py-2 rounded-md text-sm font-medium transition-all ${sortBy === 'reply_count' ? 'bg-primary-600 text-white shadow-md' : 'text-slate-600 hover:bg-slate-50'}`}
          >
            Most Helpful
          </button>
        </div>
      </div>

      {loading ? (
        <div className="space-y-4">
          {[1,2,3,4,5].map(i => (
            <div key={i} className="bg-white p-6 rounded-2xl border border-slate-100 animate-pulse h-32" />
          ))}
        </div>
      ) : (
        <div className="space-y-4">
          {posts.length === 0 ? (
            <div className="text-center py-20 bg-white rounded-3xl border border-dashed border-slate-300">
              <p className="text-slate-500 text-lg">No questions found. Be the first to ask!</p>
              <Link to="/create-post" className="btn-primary inline-block mt-4">Ask a Question</Link>
            </div>
          ) : (
            posts.map(post => (
              <div key={post._id} className="group bg-white p-6 rounded-2xl border border-slate-100 hover:border-primary-200 hover:shadow-xl hover:shadow-primary-500/5 transition-all">
                <div className="flex gap-6">
                  <div className="flex flex-col items-center gap-4 text-slate-400">
                    <div className="text-center">
                      <span className="block text-slate-800 font-bold text-lg">{post.reply_count}</span>
                      <span className="text-xs uppercase tracking-wider">Replies</span>
                    </div>
                    <div className="text-center">
                      <span className="block text-slate-800 font-bold text-lg">{post.view_count}</span>
                      <span className="text-xs uppercase tracking-wider">Views</span>
                    </div>
                  </div>
                  
                  <div className="flex-1">
                    <div className="flex items-center gap-2 text-xs text-slate-400 mb-2">
                       <img className="w-5 h-5 rounded-full" src={post.user_id.profile_picture || 'https://ui-avatars.com/api/?name='+post.user_id.username} alt="" />
                       <span className="font-medium text-slate-600">{post.user_id.username}</span>
                       <span>•</span>
                       <span>{formatDistanceToNow(new Date(post.createdAt))} ago</span>
                    </div>
                    
                    <Link to={`/post/${post._id}`} className="text-xl font-bold text-slate-900 hover:text-primary-600 transition-colors block mb-3 leading-snug">
                      {post.title}
                    </Link>
                    
                    <div className="flex flex-wrap gap-2">
                      {post.tags.map(tag => (
                        <span key={tag} className="px-3 py-1 bg-slate-100 text-slate-600 rounded-full text-xs font-medium group-hover:bg-primary-50 group-hover:text-primary-600 transition-colors">
                          # {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                  
                  <div className="self-center opacity-0 group-hover:opacity-100 transition-opacity">
                    <ChevronRight className="w-6 h-6 text-primary-500" />
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      )}

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="flex justify-center mt-12 gap-2">
          {Array.from({ length: totalPages }, (_, i) => i + 1).map(p => (
            <button
              key={p}
              onClick={() => setPage(p)}
              className={`w-10 h-10 rounded-lg font-medium transition-all ${page === p ? 'bg-primary-600 text-white' : 'bg-white text-slate-600 hover:bg-slate-50 border border-slate-200'}`}
            >
              {p}
            </button>
          ))}
        </div>
      )}
    </div>
  );
};

export default Home;
