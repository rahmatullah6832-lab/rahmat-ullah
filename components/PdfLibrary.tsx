import React from 'react';
import Header from './Header';
import { ArrowLeftIcon } from './icons/ArrowLeftIcon';
import { SearchIcon } from './icons/SearchIcon';

interface PdfLibraryProps {
  onBack: () => void;
}

const PdfLibrary: React.FC<PdfLibraryProps> = ({ onBack }) => {
  const [searchQuery, setSearchQuery] = React.useState('');

  React.useEffect(() => {
    const savedQuery = localStorage.getItem('pdfLibrarySearchQuery');
    if (savedQuery) {
      setSearchQuery(savedQuery);
    }
  }, []);

  const handleSearchChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const query = event.target.value;
    setSearchQuery(query);
    localStorage.setItem('pdfLibrarySearchQuery', query);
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
          <h2 className="text-5xl font-bold text-[#2D5A4B]">PDF Library</h2>
          <p className="mt-4 text-lg text-gray-600">Search our collection of Islamic books and texts.</p>
        </div>

        <div className="mt-12 relative">
          <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
            <SearchIcon />
          </div>
          <input
            type="search"
            name="pdf-search"
            id="pdf-search"
            placeholder="Search for books, topics, authors..."
            className="w-full p-4 pl-12 text-lg rounded-lg border border-gray-300 focus:ring-2 focus:ring-[#2D5A4B] focus:border-transparent transition-all duration-300"
            aria-label="Search PDF Library"
            value={searchQuery}
            onChange={handleSearchChange}
          />
        </div>

        <div className="mt-12 py-16 bg-gray-50/50 rounded-lg text-center text-gray-500 border border-gray-200/50">
          <p>Search results for "{searchQuery}" will be displayed here.</p>
        </div>
      </main>
    </div>
  );
};

export default PdfLibrary;