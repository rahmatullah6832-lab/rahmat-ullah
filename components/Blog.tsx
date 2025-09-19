import React from 'react';
import Header from './Header';
import { ArrowLeftIcon } from './icons/ArrowLeftIcon';
import BlogPostCard from './BlogPostCard';

export interface BlogPost {
  id: number;
  title: string;
  excerpt: string;
  author: string;
  date: string;
  content: string;
}

interface BlogProps {
  onBack: () => void;
  onPostSelect: (post: BlogPost) => void;
}

const blogPostsData: BlogPost[] = [
  {
    id: 1,
    title: 'The Five Pillars of Islam: A Comprehensive Guide',
    excerpt: 'Explore the fundamental practices that are obligatory for all Muslims and form the foundation of Muslim life.',
    author: 'Imam John Doe',
    date: 'October 26, 2023',
    content: 'The Five Pillars of Islam represent the foundational acts of worship that are obligatory for all Muslims. They are the framework of Muslim life, strengthening one\'s faith and connection to Allah (God) and the wider Muslim community.\nFirst is the Shahada, the declaration of faith, which is the sincere recitation that "There is no god but God, and Muhammad is His messenger." This simple yet profound statement is the bedrock of a Muslim\'s belief.\nNext is Salah, the ritual prayers performed five times a day, facing the Kaaba in Makkah. These prayers provide a rhythm to the day and are a direct line of communication with God, offering moments of reflection, gratitude, and supplication.\nZakat, or obligatory charity, is the third pillar. It requires Muslims who meet a certain wealth threshold to donate a portion of their assets (typically 2.5%) to those in need. Zakat purifies one\'s wealth and fosters a sense of social responsibility and compassion.\nSawm, the fasting during the month of Ramadan, is the fourth pillar. From dawn until dusk, able-bodied Muslims abstain from food, drink, and other physical needs. This act of self-discipline cultivates empathy for the less fortunate and deepens spiritual awareness.\nFinally, the Hajj is the pilgrimage to Makkah, which every Muslim must undertake at least once in their lifetime if they are physically and financially able. It is a powerful spiritual journey that promotes unity and equality among believers from all corners of the world.',
  },
  {
    id: 2,
    title: 'Understanding the Seerah: Lessons from the Prophet\'s Life',
    excerpt: 'The life of the Prophet Muhammad (peace be upon him) is a source of guidance and inspiration. Learn key lessons from his biography.',
    author: 'Dr. Jane Smith',
    date: 'October 22, 2023',
    content: 'The Seerah, the biography of the Prophet Muhammad (peace be upon him), is more than just a historical account; it is a profound source of guidance for all aspects of life. Studying his life allows us to understand the context of the Quranic revelations and see the teachings of Islam embodied in a perfect human being.\nOne of the most prominent lessons from the Seerah is the Prophet\'s unparalleled character. He was known as "Al-Amin" (the trustworthy) even before his prophethood. His interactions were marked by kindness, compassion, and mercy, not just to his followers, but to his enemies, children, animals, and the environment.\nHis leadership was exemplary. He led a community from a state of persecution to one of stability and justice. Key events, like the Treaty of Hudaybiyyah, showcase his wisdom and foresight, prioritizing long-term peace over short-term gains. He consulted his companions, valued their opinions, and empowered those around him.\nFurthermore, his perseverance is a timeless lesson in resilience. He faced immense hardship, from personal loss to public boycotts and physical abuse, yet he never wavered in his message or his trust in God. This steadfastness provides a powerful example for anyone facing adversity in their own life.\nBy studying the Seerah, we do not just learn about historical events; we learn how to be better parents, spouses, neighbors, leaders, and, most importantly, better servants of God. It is a blueprint for a life of purpose, integrity, and compassion.',
  },
  {
    id: 3,
    title: 'The Importance of Community in Islam',
    excerpt: 'Discover the significance of the Ummah (community) and the role it plays in the spiritual and social well-being of Muslims.',
    author: 'Sheikh Omar Ali',
    date: 'October 18, 2023',
    content: 'In Islam, the concept of the Ummah, or the global community of believers, is central to the faith. The Quran and the teachings of the Prophet Muhammad (peace be upon him) consistently emphasize that Muslims are like one body; when one part aches, the entire body responds.\nThis sense of community is not merely a social ideal but a spiritual necessity. It begins with the local community and the mosque, which serves as its hub. The five daily congregational prayers, the Friday sermon (Jumu\'ah), and community events all foster a sense of belonging and mutual support.\nProphet Muhammad (peace be upon him) established this foundation immediately upon his arrival in Madinah by pairing the local helpers (Ansar) with the emigrants from Makkah (Muhajirun), creating an unparalleled bond of brotherhood. This spirit of mutual care is a cornerstone of a healthy Islamic society.\nPractically, the Ummah functions as a support system. It means visiting the sick, feeding the hungry, caring for orphans and widows, and sharing in both the joys and sorrows of our neighbors. It is about enjoining what is right and forbidding what is wrong with wisdom and kindness, helping one another to grow spiritually and morally.\nIn our modern, often individualistic world, the Islamic emphasis on community is more relevant than ever. It provides a shield against loneliness and a framework for collective action to address social challenges. Strengthening our bonds with one another is not just a good deed—it is an essential part of living a complete Islamic life.',
  },
];

const Blog: React.FC<BlogProps> = ({ onBack, onPostSelect }) => {
  return (
    <div className="animate-fade-in container mx-auto px-6 py-8">
      <Header />
      <main className="mt-16 max-w-5xl mx-auto">
        <button 
          onClick={onBack} 
          className="flex items-center space-x-2 text-gray-600 hover:text-[#2D5A4B] transition-colors duration-300 font-['Lato',_sans-serif] font-bold"
          aria-label="Back to home"
        >
          <ArrowLeftIcon />
          <span>Back to Home</span>
        </button>
        
        <div className="mt-8 text-center">
          <h2 className="text-5xl font-bold text-[#2D5A4B]">Our Blog</h2>
          <p className="mt-4 text-lg text-gray-600">Articles and updates on Islamic teachings and practices.</p>
        </div>

        <div className="mt-12 space-y-12">
          {blogPostsData.map((post) => (
            <BlogPostCard 
              key={post.id}
              post={post}
              onReadMore={() => onPostSelect(post)}
            />
          ))}
        </div>
      </main>
    </div>
  );
};

export default Blog;