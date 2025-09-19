import React from 'react';
import Header from './Header';
import { ArrowLeftIcon } from './icons/ArrowLeftIcon';
import { BlogPost } from './Blog';
import { CalendarIcon } from './icons/CalendarIcon';

interface BlogPostDetailProps {
  post: BlogPost;
  onBack: () => void;
}

interface Comment {
  name: string;
  text: string;
}

const BlogPostDetail: React.FC<BlogPostDetailProps> = ({ post, onBack }) => {
  const [comments, setComments] = React.useState<Comment[]>([]);
  const [name, setName] = React.useState('');
  const [commentText, setCommentText] = React.useState('');

  const handleCommentSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (name.trim() && commentText.trim()) {
      setComments([...comments, { name: name.trim(), text: commentText.trim() }]);
      setName('');
      setCommentText('');
    }
  };

  return (
    <div className="animate-fade-in container mx-auto px-6 py-8">
      <Header />
      <main className="mt-16 max-w-3xl mx-auto">
        <button 
          onClick={onBack} 
          className="flex items-center space-x-2 text-gray-600 hover:text-[#2D5A4B] transition-colors duration-300 font-['Lato',_sans-serif] font-bold"
          aria-label="Back to blog list"
        >
          <ArrowLeftIcon />
          <span>Back to Blog</span>
        </button>
        
        <article className="mt-8">
          <h1 className="text-4xl md:text-5xl font-bold text-[#2D5A4B] font-['Playfair_Display',_serif] leading-tight">{post.title}</h1>
          <div className="flex items-center space-x-4 mt-4 text-base text-gray-500">
            <div className="flex items-center space-x-2">
                <CalendarIcon />
                <span>{post.date}</span>
            </div>
            <span>•</span>
            <span>By {post.author}</span>
          </div>

          <div className="mt-10 text-lg text-gray-700 leading-relaxed space-y-6 font-['Lato',_sans-serif]">
            {post.content.split('\n').map((paragraph, index) => (
              <p key={index}>{paragraph}</p>
            ))}
          </div>
        </article>

        <section className="mt-16 border-t pt-8">
          <h2 className="text-3xl font-bold text-[#2D5A4B] font-['Playfair_Display',_serif]">Leave a Comment</h2>
          
          <form onSubmit={handleCommentSubmit} className="mt-6 space-y-4">
            <div>
              <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-1">Name</label>
              <input 
                type="text" 
                id="name" 
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full p-3 text-base rounded-lg border border-gray-300 focus:ring-2 focus:ring-[#2D5A4B] focus:border-transparent transition-all duration-300"
                required
              />
            </div>
            <div>
              <label htmlFor="comment" className="block text-sm font-medium text-gray-700 mb-1">Comment</label>
              <textarea 
                id="comment" 
                rows={4}
                value={commentText}
                onChange={(e) => setCommentText(e.target.value)}
                className="w-full p-3 text-base rounded-lg border border-gray-300 focus:ring-2 focus:ring-[#2D5A4B] focus:border-transparent transition-all duration-300"
                required
              ></textarea>
            </div>
            <button 
              type="submit"
              className="self-start bg-[#2D5A4B] text-white py-2 px-6 rounded-md hover:bg-[#214238] transition-all duration-300 font-['Lato',_sans-serif] font-bold transform hover:scale-105">
              Post Comment
            </button>
          </form>

          <div className="mt-12">
            <h3 className="text-2xl font-semibold text-[#2D5A4B] font-['Playfair_Display',_serif] border-b pb-3 mb-6">
              Comments ({comments.length})
            </h3>
            {comments.length === 0 ? (
              <p className="text-gray-500">Be the first to comment.</p>
            ) : (
              <div className="space-y-6">
                {comments.map((comment, index) => (
                  <div key={index} className="bg-gray-50/80 p-5 rounded-lg border border-gray-200/60 animate-slide-in-up-fade" style={{ animationDelay: `${index * 100}ms` }}>
                    <p className="font-bold text-[#2D5A4B] text-base">{comment.name}</p>
                    <p className="mt-2 text-base text-gray-700">{comment.text}</p>
                  </div>
                ))}
              </div>
            )}
          </div>
        </section>
      </main>
    </div>
  );
};

export default BlogPostDetail;