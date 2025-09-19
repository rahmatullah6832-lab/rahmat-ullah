import React from 'react';
import Header from './Header';
import { ArrowLeftIcon } from './icons/ArrowLeftIcon';
import GuidelineCard from './GuidelineCard';
import { ChecklistIcon } from './icons/ChecklistIcon';

interface GuidelinesProps {
  onBack: () => void;
}

const guidelinesData = [
  {
    title: 'Daily Prayers (Salah)',
    description: 'A step-by-step guide to performing the five daily prayers correctly and with devotion.',
  },
  {
    title: 'Fasting in Ramadan (Sawm)',
    description: 'Understand the rules, benefits, and spiritual significance of fasting during the holy month.',
  },
  {
    title: 'Charity (Zakat & Sadaqah)',
    description: 'Learn about the obligation of Zakat and the virtues of voluntary charity in Islam.',
  },
  {
    title: 'Pilgrimage (Hajj & Umrah)',
    description: 'An overview of the rituals and significance of the pilgrimage to Makkah.',
  },
  {
    title: 'Quranic Studies',
    description: 'Resources and guides for reading, understanding, and reflecting upon the Holy Quran.',
  },
  {
    title: 'Islamic Ethics & Morals',
    description: 'Guidance on developing good character and embodying Islamic virtues in daily life.',
  },
];


const Guidelines: React.FC<GuidelinesProps> = ({ onBack }) => {
  const handleGuidelineClick = (title: string) => {
    alert(`You clicked on the guideline: "${title}". A detailed view can be implemented here.`);
  };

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
          <h2 className="text-5xl font-bold text-[#2D5A4B]">Guidelines</h2>
          <p className="mt-4 text-lg text-gray-600">Explore guides on various Islamic topics.</p>
        </div>

        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {guidelinesData.map((guideline, index) => (
            <GuidelineCard 
              key={index}
              icon={<ChecklistIcon />}
              title={guideline.title}
              description={guideline.description}
              onClick={() => handleGuidelineClick(guideline.title)}
            />
          ))}
        </div>
      </main>
    </div>
  );
};

export default Guidelines;