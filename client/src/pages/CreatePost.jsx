import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../api/axios';
import { toast } from 'react-hot-toast';
import { Image, X, Tag as TagIcon, Send, Sparkles } from 'lucide-react';
import ReactMarkdown from 'react-markdown';

const CreatePost = () => {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [tags, setTags] = useState([]);
  const [tagInput, setTagInput] = useState('');
  const [images, setImages] = useState([]); // Base64 or URLs
  const [isPreview, setIsPreview] = useState(false);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleAddTag = (e) => {
    if (e.key === 'Enter' && tagInput.trim()) {
      e.preventDefault();
      if (!tags.includes(tagInput.trim())) {
        setTags([...tags, tagInput.trim()]);
      }
      setTagInput('');
    }
  };

  const removeTag = (tag) => {
    setTags(tags.filter(t => t !== tag));
  };

  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      if (file.size > 5 * 1024 * 1024) return toast.error("Image too large (max 5MB)");
      if (images.length >= 3) return toast.error("Max 3 images allowed");

      const reader = new FileReader();
      reader.onloadend = () => {
        setImages([...images, reader.result]);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (tags.length === 0) return toast.error("Add at least one tag");
    
    setLoading(true);
    try {
      const { data } = await api.post('/posts', { title, description, tags, images });
      
      if (data.is_flagged) {
        toast.error("Your post was flagged by AI for moderation and will be reviewed.");
        navigate('/');
      } else {
        toast.success("Post created successfully!");
        navigate(`/post/${data._id}`);
      }
    } catch (error) {
      toast.error(error.response?.data?.message || "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold text-slate-900">Ask a Question</h1>
          <p className="text-slate-500">Be specific and imagine you’re asking a question to another person.</p>
        </div>
        <div className="flex items-center gap-2 bg-white p-1 rounded-lg border border-slate-200">
           <button 
             onClick={() => setIsPreview(false)}
             className={`px-4 py-2 rounded-md text-sm font-medium transition-all ${!isPreview ? 'bg-slate-100 text-slate-900' : 'text-slate-500'}`}
           >Edit</button>
           <button 
             onClick={() => setIsPreview(true)}
             className={`px-4 py-2 rounded-md text-sm font-medium transition-all ${isPreview ? 'bg-slate-100 text-slate-900' : 'text-slate-500'}`}
           >Preview</button>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
          <label className="block text-sm font-bold text-slate-700 mb-2">Title</label>
          <input 
            type="text" 
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            required
            maxLength={200}
            className="input-field text-lg font-semibold"
            placeholder="e.g. How to use React Context with AI moderation safely?"
          />
        </div>

        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm min-h-[400px] flex flex-col">
          <label className="block text-sm font-bold text-slate-700 mb-2">Description (Markdown supported)</label>
          {isPreview ? (
            <div className="prose max-w-none flex-1 border border-slate-100 p-4 rounded-lg bg-slate-50">
              <ReactMarkdown>{description || "*Nothing to preview*"}</ReactMarkdown>
            </div>
          ) : (
            <textarea 
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              required
              className="input-field flex-1 resize-none font-mono text-sm leading-relaxed"
              placeholder="Explain your problem in detail..."
            />
          )}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
            <label className="block text-sm font-bold text-slate-700 mb-2 flex items-center gap-2">
              <TagIcon className="w-4 h-4" /> Tags
            </label>
            <input 
              type="text" 
              value={tagInput}
              onChange={(e) => setTagInput(e.target.value)}
              onKeyDown={handleAddTag}
              className="input-field mb-3"
              placeholder="Add tags (press Enter)..."
            />
            <div className="flex flex-wrap gap-2">
              {tags.map(tag => (
                <span key={tag} className="flex items-center gap-1 px-3 py-1 bg-primary-50 text-primary-700 rounded-full text-xs font-bold">
                  {tag}
                  <button type="button" onClick={() => removeTag(tag)}><X className="w-3 h-3" /></button>
                </span>
              ))}
            </div>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
            <label className="block text-sm font-bold text-slate-700 mb-2 flex items-center gap-2">
              <Image className="w-4 h-4" /> Images (Max 3)
            </label>
            <div className="flex gap-4">
               {images.map((img, i) => (
                 <div key={i} className="relative w-20 h-20 rounded-lg overflow-hidden border border-slate-200">
                    <img src={img} className="w-full h-full object-cover" alt="" />
                    <button 
                      type="button" 
                      onClick={() => setImages(images.filter((_, idx) => idx !== i))}
                      className="absolute top-1 right-1 bg-red-500 text-white rounded-full p-1"
                    >
                      <X className="w-3 h-3" />
                    </button>
                 </div>
               ))}
               {images.length < 3 && (
                 <label className="w-20 h-20 flex flex-col items-center justify-center border-2 border-dashed border-slate-300 rounded-lg hover:border-primary-400 hover:bg-primary-50 cursor-pointer transition-all">
                    <PlusIcon className="w-6 h-6 text-slate-400" />
                    <input type="file" className="hidden" accept="image/*" onChange={handleImageUpload} />
                 </label>
               )}
            </div>
          </div>
        </div>

        <div className="flex items-center justify-end gap-4">
           <div className="flex items-center gap-2 text-primary-600 text-sm font-medium">
             <Sparkles className="w-4 h-4" /> AI Moderation Active
           </div>
           <button 
             type="submit" 
             disabled={loading}
             className="btn-primary px-12 py-3 text-lg font-bold flex items-center gap-2"
           >
             {loading ? 'Posting...' : <>Submit Question <Send className="w-4 h-4" /></>}
           </button>
        </div>
      </form>
    </div>
  );
};

const PlusIcon = (props) => (
  <svg {...props} fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
  </svg>
);

export default CreatePost;
