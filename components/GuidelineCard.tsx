import React from 'react';

interface GuidelineCardProps {
  icon: React.ReactNode;
  title: string;
  description: string;
  onClick?: () => void;
}

const GuidelineCard: React.FC<GuidelineCardProps> = ({ icon, title, description, onClick }) => {
  const handleKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    if (onClick && (event.key === 'Enter' || event.key === ' ')) {
      event.preventDefault();
      onClick();
    }
  };

  return (
    <div 
      className="bg-white/80 backdrop-blur-sm p-6 rounded-lg shadow-sm border border-gray-200/50 flex flex-col hover:shadow-xl hover:-translate-y-2 focus-within:ring-2 focus-within:ring-offset-2 focus-within:ring-[#2D5A4B] transition-all duration-300 cursor-pointer"
      onClick={onClick}
      onKeyDown={handleKeyDown}
      role="button"
      tabIndex={0}
      aria-label={`View details for ${title}`}
    >
      <div className="flex items-center space-x-3">
        <div className="text-3xl text-[#2D5A4B]">
          {icon}
        </div>
        <h3 className="text-xl font-semibold text-[#2D5A4B] font-['Playfair_Display',_serif]">{title}</h3>
      </div>
      <p className="mt-4 text-gray-600 flex-grow font-['Lato',_sans-serif]">
        {description}
      </p>
    </div>
  );
};

export default GuidelineCard;