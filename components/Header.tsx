
import React from 'react';
import { QuranIcon } from './icons/QuranIcon';

const Header: React.FC = () => {
  return (
    <header className="flex items-center space-x-4 cursor-pointer group">
      <div className="group-hover:rotate-[-3deg] transition-transform duration-300 ease-in-out">
        <QuranIcon />
      </div>
      <h1 className="text-3xl font-semibold text-[#2D5A4B] group-hover:text-[#214238] transition-colors">Anur Organization</h1>
    </header>
  );
};

export default Header;