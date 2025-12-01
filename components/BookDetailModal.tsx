import React, { useState, useEffect } from 'react';
import { Book } from '../types';
import { X, MapPin, BookOpen, Star, Share2, Sparkles, Navigation } from 'lucide-react';
import { generateAuthorInsight } from '../services/geminiService';

interface BookDetailModalProps {
  book: Book;
  onClose: () => void;
}

export const BookDetailModal: React.FC<BookDetailModalProps> = ({ book, onClose }) => {
  const [authorInsight, setAuthorInsight] = useState<string>('');
  const [isLoadingInsight, setIsLoadingInsight] = useState(false);

  useEffect(() => {
    const fetchInsight = async () => {
      setIsLoadingInsight(true);
      const insight = await generateAuthorInsight(book.author);
      setAuthorInsight(insight);
      setIsLoadingInsight(false);
    };
    fetchInsight();
  }, [book.author]);

  // Mock visual shelf map
  const renderShelfMap = () => {
    const shelves = Array(5).fill(null).map((_, i) => i + 1); // 5 shelves high
    const sections = Array(8).fill(null).map((_, i) => i + 1); // 8 sections wide
    
    // Parse location for visualization mock
    const targetShelf = parseInt(book.location.shelf) || 3;
    const targetSection = 4; // Arbitrary for mock visual

    return (
      <div className="bg-slate-900 p-6 rounded-xl text-white mt-6">
        <div className="flex items-center justify-between mb-4">
          <h4 className="font-bold flex items-center text-emerald-400">
            <Navigation className="w-4 h-4 mr-2" />
            Location Guide
          </h4>
          <span className="text-xs text-slate-400">Floor {book.location.floor} • Aisle {book.location.aisle}</span>
        </div>
        
        <div className="flex gap-4">
          {/* Visual Shelf Representation */}
          <div className="flex-1 bg-slate-800 p-4 rounded-lg border border-slate-700 relative">
             <div className="absolute -top-3 left-4 bg-slate-900 px-2 text-xs text-slate-400">Aisle View</div>
             <div className="space-y-2 mt-2">
                {shelves.map((shelf) => (
                  <div key={shelf} className="flex gap-1 h-3 w-full">
                     {sections.map((sec) => {
                        const isTarget = shelf === targetShelf && sec === targetSection;
                        return (
                          <div 
                            key={sec} 
                            className={`flex-1 rounded-sm ${isTarget ? 'bg-emerald-500 animate-pulse shadow-[0_0_10px_rgba(16,185,129,0.5)]' : 'bg-slate-700'}`}
                          />
                        );
                     })}
                  </div>
                ))}
             </div>
             <div className="mt-3 text-center text-xs text-slate-400 font-mono">
                Shelf {book.location.shelf}
             </div>
          </div>

          {/* Text Directions */}
          <div className="w-1/3 flex flex-col justify-center space-y-4">
             <div className="bg-slate-800/50 p-3 rounded border border-slate-700">
                <span className="block text-xs text-slate-500 uppercase font-bold mb-1">Section</span>
                <span className="text-lg font-medium">{book.location.section}</span>
             </div>
             <div className="bg-slate-800/50 p-3 rounded border border-slate-700">
                <span className="block text-xs text-slate-500 uppercase font-bold mb-1">Call Number</span>
                <span className="text-lg font-mono text-emerald-400">{book.id.padStart(3, '0')}.{book.title.substring(0,3).toUpperCase()}</span>
             </div>
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6">
      <div className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm" onClick={onClose}></div>
      
      <div className="relative bg-white rounded-2xl shadow-2xl w-full max-w-4xl max-h-[90vh] overflow-y-auto flex flex-col md:flex-row overflow-hidden">
        <button 
          onClick={onClose}
          className="absolute top-4 right-4 z-10 p-2 bg-white/80 rounded-full hover:bg-slate-100 transition-colors"
        >
          <X className="w-5 h-5 text-slate-600" />
        </button>

        {/* Left Col: Image */}
        <div className="md:w-1/3 bg-slate-100 relative">
          <img src={book.coverUrl} alt={book.title} className="w-full h-full object-cover min-h-[300px]" />
          <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-black/80 to-transparent p-6 pt-20">
             <div className="flex items-center space-x-2 text-white/90">
               <Star className="w-4 h-4 text-amber-400 fill-amber-400" />
               <span className="font-bold">{book.rating}</span>
               <span className="text-white/60 text-sm">• {book.publishYear}</span>
             </div>
          </div>
        </div>

        {/* Right Col: Content */}
        <div className="md:w-2/3 p-6 md:p-8 md:overflow-y-auto">
          <div className="mb-6">
             <div className="flex items-center space-x-2 mb-2">
               <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-indigo-50 text-indigo-600">
                 {book.category}
               </span>
               <span className={`px-2.5 py-0.5 rounded-full text-xs font-semibold ${book.status === 'Available' ? 'bg-emerald-50 text-emerald-600' : 'bg-rose-50 text-rose-600'}`}>
                 {book.status}
               </span>
             </div>
             <h2 className="text-3xl font-bold text-slate-900 leading-tight mb-2">{book.title}</h2>
             <h3 className="text-xl text-slate-600 font-medium">{book.author}</h3>
          </div>

          <p className="text-slate-600 leading-relaxed mb-6">
            {book.description}
          </p>

          {/* AI Insight Box */}
          <div className="bg-indigo-50 border border-indigo-100 rounded-xl p-4 mb-6 relative overflow-hidden">
             <div className="flex items-start gap-3 relative z-10">
               <div className="bg-white p-2 rounded-lg shadow-sm text-indigo-600">
                 <Sparkles className="w-5 h-5" />
               </div>
               <div>
                 <h5 className="font-bold text-indigo-900 text-sm mb-1">AI Author Insight</h5>
                 <p className="text-sm text-indigo-800/80 leading-snug">
                   {isLoadingInsight ? (
                     <span className="animate-pulse">Consulting the archives...</span>
                   ) : authorInsight || "Ask our librarian for more details!"}
                 </p>
               </div>
             </div>
             {/* Decorative background circle */}
             <div className="absolute -right-6 -top-6 w-24 h-24 bg-indigo-100 rounded-full opacity-50"></div>
          </div>

          <div className="grid grid-cols-2 gap-4">
             <button className="flex items-center justify-center w-full py-3 bg-slate-900 text-white rounded-lg hover:bg-slate-800 transition-colors font-medium">
                <BookOpen className="w-4 h-4 mr-2" /> Reserve Book
             </button>
             <button className="flex items-center justify-center w-full py-3 border border-slate-200 text-slate-700 rounded-lg hover:bg-slate-50 transition-colors font-medium">
                <Share2 className="w-4 h-4 mr-2" /> Share Details
             </button>
          </div>

          {renderShelfMap()}

        </div>
      </div>
    </div>
  );
};
