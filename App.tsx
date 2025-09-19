import React from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import FeatureCard from './components/FeatureCard';
import { PdfIcon } from './components/icons/PdfIcon';
import { GuidelinesIcon } from './components/icons/GuidelinesIcon';
import { BlogIcon } from './components/icons/BlogIcon';
import PdfLibrary from './components/PdfLibrary';
import Guidelines from './components/Guidelines';
import Blog, { BlogPost } from './components/Blog';
import BlogPostDetail from './components/BlogPostDetail';

const App: React.FC = () => {
  const [activeView, setActiveView] = React.useState('home');
  const [selectedPost, setSelectedPost] = React.useState<BlogPost | null>(null);

  const handleSelectPost = (post: BlogPost) => {
    setSelectedPost(post);
    setActiveView('blogPostDetail');
  };

  const renderHome = () => (
    <div className="animate-fade-in">
      <div className="container mx-auto px-6 py-8">
        <Header />
        <main>
          <Hero />
          <div className="mt-16 max-w-5xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
              <FeatureCard
                icon={<PdfIcon />}
                title="PDF Library"
                description="Browse and read our collection of Islamic books and texts"
                buttonText="Browse Library"
                onButtonClick={() => setActiveView('pdfLibrary')}
              />
              <FeatureCard
                icon={<GuidelinesIcon />}
                title="Guidelines"
                description="Access short guides, videos, and lectures on various Islamic topics."
                buttonText="View Guidelines"
                onButtonClick={() => setActiveView('guidelines')}
              />
            </div>
            <div className="mt-10 grid grid-cols-1">
               <FeatureCard
                icon={<BlogIcon />}
                title="Blog"
                description="Read articles and updates on Islamic teachings and practices"
                buttonText="Read Blog"
                onButtonClick={() => setActiveView('blog')}
              />
            </div>
          </div>
        </main>
      </div>
    </div>
  );

  if (activeView === 'pdfLibrary') {
    return <PdfLibrary onBack={() => setActiveView('home')} />;
  }
  if (activeView === 'guidelines') {
    return <Guidelines onBack={() => setActiveView('home')} />;
  }
  if (activeView === 'blog') {
    return <Blog onBack={() => setActiveView('home')} onPostSelect={handleSelectPost} />;
  }
  if (activeView === 'blogPostDetail' && selectedPost) {
    return <BlogPostDetail post={selectedPost} onBack={() => setActiveView('blog')} />;
  }

  return (
    <div className="bg-[#FBFBF8] min-h-screen text-[#2D5A4B]">
      {renderHome()}
    </div>
  );
};

export default App;