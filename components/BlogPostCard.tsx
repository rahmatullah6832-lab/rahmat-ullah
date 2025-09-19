import React from 'react';
import { BlogPost } from './Blog';
import { CalendarIcon } from './icons/CalendarIcon';

interface BlogPostCardProps {
  post: BlogPost;
  onReadMore: () => void;
}

const BlogPostCard: React.FC<BlogPostCardProps> = ({ post, onReadMore }) => {
  return (
    <div className="bg-white/80 backdrop-blur-sm p-8 rounded-lg shadow-sm border border-gray-200/50 flex flex-col transition-all duration-300 ease-in-out hover:shadow-xl hover:-translate-y-2">
      <h3 className="text-3xl font-semibold text-[#2D5A4B] font-['Playfair_Display',_serif]">{post.title}</h3>
      <div className="flex items-center space-x-4 mt-3 text-sm text-gray-500">
        <div className="flex items-center space-x-1.5">
            <CalendarIcon />
            <span>{post.date}</span>
        </div>
        <span>•</span>
        <span>By {post.author}</span>
      </div>
      <p className="mt-4 text-gray-600 flex-grow font-['Lato',_sans-serif]">
        {post.excerpt}
      </p>
      <button 
        onClick={onReadMore}
        className="mt-6 self-start bg-transparent text-[#2D5A4B] py-2 px-0 rounded-md hover:underline transition-all duration-300 font-['Lato',_sans-serif] font-bold group"
        aria-label={`Read more about ${post.title}`}
        >
        Read More <span className="inline-block transition-transform duration-300 group-hover:translate-x-1">→</span>
      </button>
    </div>
  );
};

export default BlogPostCard;