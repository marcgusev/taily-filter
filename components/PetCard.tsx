import React from 'react';
import { Heart } from 'lucide-react';
import { Pet } from '../types';

interface PetCardProps {
  pet: Pet;
}

const PetCard: React.FC<PetCardProps> = ({ pet }) => {
  return (
    <div className="bg-white rounded-xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow overflow-hidden flex flex-col h-full group">
      {/* Image Area */}
      <div className="relative h-56 overflow-hidden">
        <img 
          src={pet.image} 
          alt={pet.title} 
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
        {/* Favorite Button */}
        <button className="absolute top-3 right-3 p-1.5 rounded-full bg-black/20 hover:bg-black/40 text-white backdrop-blur-sm transition-colors">
          <Heart className="w-4 h-4" />
        </button>
        
        {/* Badge (like "1 питомец" or similar if needed, not explicitly shown for all but good for parity) */}
        {pet.tags && pet.tags.length > 0 && (
          <span className="absolute top-3 left-3 bg-gray-900/60 backdrop-blur-md text-white text-xs font-medium px-2.5 py-1 rounded-md">
            {pet.tags[0]}
          </span>
        )}
      </div>

      {/* Content Area */}
      <div className="p-4 flex flex-col flex-1">
        <h3 className="text-gray-900 font-bold text-lg mb-1 line-clamp-1">{pet.title}</h3>
        <p className="text-gray-500 text-sm mb-3">{pet.category}{pet.breed !== pet.category ? `, ${pet.breed}` : ''}</p>
        
        <p className="text-gray-400 text-xs mb-4 line-clamp-1">{pet.location}</p>

        <div className="mt-auto flex items-center justify-between pt-3 border-t border-gray-50">
          <div className="font-semibold">
            {pet.isAdoption ? (
              <span className="text-primary">Усыновление</span>
            ) : (
              <span className="text-gray-900">{pet.price} {pet.currency}</span>
            )}
          </div>
          
          <button className="text-sm font-medium text-gray-700 hover:text-primary transition-colors flex items-center">
            Посмотреть больше 
            <span className="ml-1 text-lg leading-none">›</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default PetCard;