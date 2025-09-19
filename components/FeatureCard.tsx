import React from 'react';

interface FeatureCardProps {
  icon: React.ReactNode;
  title: string;
  description: string;
  buttonText: string;
  onButtonClick?: () => void;
}

const FeatureCard: React.FC<FeatureCardProps> = ({ icon, title, description, buttonText, onButtonClick }) => {
  return (
    <div className="bg-white/80 backdrop-blur-sm p-8 rounded-lg shadow-sm border border-gray-200/50 flex flex-col transition-all duration-300 ease-in-out hover:shadow-xl hover:-translate-y-2">
      <div className="flex items-center space-x-4">
        <div className="text-4xl text-[#2D5A4B]">
          {icon}
        </div>
        <h3 className="text-3xl font-semibold text-[#2D5A4B]">{title}</h3>
      </div>
      <p className="mt-4 text-gray-600 flex-grow font-['Lato',_sans-serif]">
        {description}
      </p>
      <button 
        onClick={onButtonClick}
        className="mt-6 self-start bg-[#2D5A4B] text-white py-2 px-6 rounded-md hover:bg-[#214238] transition-all duration-300 font-['Lato',_sans-serif] font-bold transform hover:scale-105">
        {buttonText}
      </button>
    </div>
  );
};

export default FeatureCard;