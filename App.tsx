
import React, { useState, useMemo } from 'react';
import { LayoutGrid, List, Map, ChevronDown, Search } from 'lucide-react';
import Sidebar from './components/Sidebar';
import PetCard from './components/PetCard';
import { MOCK_PETS } from './constants';
import { FilterState } from './types';

const App: React.FC = () => {
  const [filters, setFilters] = useState<FilterState>({
    category: null,
    breeds: [],
    location: '',
    coordinates: null,
    radius: 50,
    gender: null,
    size: null,
    color: null,
    coat: null,
    priceMin: 0,
    priceMax: 5000,
    isAdoption: false,
    ageMin: 0,
    ageMax: 20
  });

  const filteredPets = useMemo(() => {
    return MOCK_PETS.filter(pet => {
      // Category
      if (filters.category && pet.category !== filters.category) return false;
      
      // Breed
      if (filters.breeds.length > 0 && !filters.breeds.includes(pet.breed)) return false;
      
      // Location
      if (filters.location && !pet.location.toLowerCase().includes(filters.location.toLowerCase())) return false;
      
      // Gender Logic
      if (filters.gender) {
        if (filters.gender === 'unknown') {
          // If user wants Unknown, we include pets where gender is undefined or explicit 'Unknown'
          if (pet.gender && pet.gender.toLowerCase() !== 'unknown') return false;
        } else {
          // Normal matching
          if (pet.gender?.toLowerCase() !== filters.gender) return false;
        }
      }
      
      // Size
      if (filters.size && pet.size?.toLowerCase() !== filters.size) return false;
      
      // Color
      if (filters.color && pet.color !== filters.color) return false;

      // Coat
      if (filters.coat && pet.coat !== filters.coat) return false;
      
      // Adoption / Price
      if (filters.isAdoption) {
         if (!pet.isAdoption) return false;
      } else {
         const price = pet.price || 0;
         if (price < filters.priceMin || price > filters.priceMax) return false;
      }
      
      // Age
      const age = pet.ageYears || 0;
      if (age < filters.ageMin || age > filters.ageMax) return false;

      return true;
    });
  }, [filters]);

  return (
    <div className="min-h-screen bg-[#f9fafb] p-4 md:p-8 font-sans">
      <div className="max-w-[1440px] mx-auto flex flex-col lg:flex-row gap-8 items-start">
        
        {/* Left Sidebar - Filters */}
        <Sidebar className="w-full lg:w-80" filters={filters} setFilters={setFilters} />

        {/* Right Content - Results */}
        <main className="flex-1 w-full">
          {/* Header & Controls */}
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-8 gap-4">
            <div>
              <h1 className="text-2xl font-bold text-gray-900 mb-1">
                {filters.isAdoption ? 'Pets for Adoption' : 'Find your friend'}
              </h1>
              <p className="text-gray-500 text-sm font-medium">
                {filteredPets.length} results found
              </p>
            </div>

            <div className="flex items-center gap-3 w-full sm:w-auto">
              {/* View Toggle */}
              <div className="flex bg-white rounded-xl border border-gray-100 p-1 shadow-sm">
                 <button className="p-2.5 text-gray-400 hover:text-gray-700 hover:bg-gray-50 rounded-lg transition-all flex items-center gap-2">
                    <List className="w-5 h-5" />
                 </button>
                 <button className="p-2.5 bg-primary/10 text-primary rounded-lg shadow-sm flex items-center gap-2">
                    <LayoutGrid className="w-5 h-5" />
                 </button>
                 <button className="p-2.5 text-gray-400 hover:text-gray-700 hover:bg-gray-50 rounded-lg transition-all flex items-center gap-2">
                    <Map className="w-5 h-5" />
                 </button>
              </div>

              {/* Sort Dropdown */}
              <div className="relative ml-auto sm:ml-0">
                <button className="flex items-center gap-2 bg-white border border-gray-100 text-gray-700 text-sm font-medium py-2.5 px-4 rounded-xl shadow-sm hover:border-gray-200 transition-all">
                   <span>Sort by: <span className="text-gray-900 font-semibold">Newest</span></span>
                   <ChevronDown className="w-4 h-4 text-gray-400" />
                </button>
              </div>
            </div>
          </div>

          {/* Grid of Pets */}
          {filteredPets.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
              {filteredPets.map((pet) => (
                <PetCard key={pet.id} pet={pet} />
              ))}
            </div>
          ) : (
             <div className="flex flex-col items-center justify-center py-20 text-center">
               <div className="bg-gray-100 p-6 rounded-full mb-4">
                 <Search className="w-10 h-10 text-gray-400" />
               </div>
               <h3 className="text-lg font-bold text-gray-900 mb-1">No pets found</h3>
               <p className="text-gray-500 max-w-sm">
                 Try adjusting your filters or search criteria to find what you are looking for.
               </p>
               <button 
                 onClick={() => setFilters(prev => ({...prev, category: null, breeds: [], priceMin: 0, priceMax: 5000, isAdoption: false}))}
                 className="mt-6 text-primary font-semibold hover:underline"
               >
                 Clear all filters
               </button>
             </div>
          )}
        </main>
      </div>
    </div>
  );
};

export default App;
