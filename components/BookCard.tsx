import React from 'react';
import { Book } from '../types';
import { MapPin, User, Info, CheckCircle, XCircle, Clock } from 'lucide-react';

interface BookCardProps {
  book: Book;
  onClick: (book: Book) => void;
  viewMode: 'grid' | 'list';
}

export const BookCard: React.FC<BookCardProps> = ({ book, onClick, viewMode }) => {
  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Available': return 'text-emerald-600 bg-emerald-50 border-emerald-100';
      case 'Checked Out': return 'text-rose-600 bg-rose-50 border-rose-100';
      case 'Reserved': return 'text-amber-600 bg-amber-50 border-amber-100';
      default: return 'text-slate-600 bg-slate-50';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'Available': return <CheckCircle className="w-3 h-3 mr-1" />;
      case 'Checked Out': return <XCircle className="w-3 h-3 mr-1" />;
      case 'Reserved': return <Clock className="w-3 h-3 mr-1" />;
      default: return null;
    }
  };

  if (viewMode === 'list') {
    return (
      <div 
        onClick={() => onClick(book)}
        className="group relative flex bg-white border border-slate-200 rounded-xl overflow-hidden hover:shadow-lg transition-all cursor-pointer"
      >
        <div className="w-24 h-32 flex-shrink-0 bg-slate-100">
          <img src={book.coverUrl} alt={book.title} className="w-full h-full object-cover" />
        </div>
        <div className="flex-1 p-4 flex flex-col justify-center">
          <h3 className="text-lg font-bold text-slate-800 group-hover:text-indigo-600 transition-colors">{book.title}</h3>
          <p className="text-sm text-slate-500 flex items-center mt-1">
            <User className="w-3 h-3 mr-1" /> {book.author}
          </p>
          <div className="mt-3 flex items-center space-x-3">
            <span className={`text-xs px-2 py-1 rounded-full border flex items-center ${getStatusColor(book.status)}`}>
              {getStatusIcon(book.status)} {book.status}
            </span>
            <span className="text-xs text-slate-400 flex items-center">
              <MapPin className="w-3 h-3 mr-1" /> Floor {book.location.floor}, Aisle {book.location.aisle}
            </span>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div 
      onClick={() => onClick(book)}
      className="group bg-white border border-slate-200 rounded-2xl overflow-hidden hover:shadow-xl hover:-translate-y-1 transition-all duration-300 cursor-pointer flex flex-col h-full"
    >
      <div className="relative aspect-[2/3] overflow-hidden bg-slate-100">
        <img 
          src={book.coverUrl} 
          alt={book.title} 
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" 
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-4">
          <p className="text-white text-xs font-medium truncate">{book.description}</p>
        </div>
        <div className="absolute top-3 right-3">
          <span className={`text-xs font-bold px-2 py-1 rounded-full shadow-sm flex items-center bg-white/90 backdrop-blur-sm ${getStatusColor(book.status).split(' ')[0]}`}>
             {book.status}
          </span>
        </div>
      </div>
      
      <div className="p-4 flex-1 flex flex-col">
        <h3 className="text-lg font-bold text-slate-900 leading-tight mb-1 line-clamp-2">{book.title}</h3>
        <p className="text-sm text-slate-500 font-medium mb-3">{book.author}</p>
        
        <div className="mt-auto pt-3 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500">
           <span className="flex items-center">
             <MapPin className="w-3 h-3 mr-1" /> {book.location.section}
           </span>
           <span className="font-mono bg-slate-100 px-1.5 py-0.5 rounded text-slate-600">
             {book.location.aisle}
           </span>
        </div>
      </div>
    </div>
  );
};
