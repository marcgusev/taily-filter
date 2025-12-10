
import React, { useState, useRef, useEffect, useMemo } from 'react';
import { 
  Filter, ChevronDown, MapPin, Search, Check, ChevronUp, 
  Dog, Cat, Bird, Rabbit, Turtle, Fish,
  Navigation, X,
  HeartHandshake, Coins, Palette,
  Scissors, Calendar, Ruler, HelpCircle, Loader2
} from 'lucide-react';
import { CATEGORIES, BREEDS_BY_CATEGORY, CITIES } from '../constants';
import { FilterState } from '../types';
import DualRangeSlider from './DualRangeSlider';
import LocationMap from './LocationMap';

interface SidebarProps {
  className?: string;
  filters: FilterState;
  setFilters: React.Dispatch<React.SetStateAction<FilterState>>;
}

interface ColorOption {
  id: string;
  label: string;
  style: React.CSSProperties;
  checkColor: 'white' | 'black';
}

// Configuration for dynamic category traits
const CATEGORY_SETTINGS: Record<string, { maxAge: number }> = {
  'Dogs': { maxAge: 20 },
  'Cats': { maxAge: 25 },
  'Birds': { maxAge: 80 }, // Parrots live long
  'Reptiles': { maxAge: 150 }, // Turtles live very long
  'Fish': { maxAge: 20 },
  'Small Pets': { maxAge: 10 },
};

const DEFAULT_MAX_AGE = 30;

const Sidebar: React.FC<SidebarProps> = ({ className, filters, setFilters }) => {
  
  // UI State
  const [isBreedOpen, setIsBreedOpen] = useState(false);
  const [isLocationOpen, setIsLocationOpen] = useState(false);
  const [isCharacteristicsOpen, setIsCharacteristicsOpen] = useState(false);
  const [breedSearch, setBreedSearch] = useState('');
  const [activeBreedTab, setActiveBreedTab] = useState('All');
  const [isLocating, setIsLocating] = useState(false);
  const [citySearch, setCitySearch] = useState('');
  
  const breedDropdownRef = useRef<HTMLDivElement>(null);
  const locationDropdownRef = useRef<HTMLDivElement>(null);

  // --- Dynamic Logic Helpers ---

  const currentMaxAge = useMemo(() => {
    if (filters.category && CATEGORY_SETTINGS[filters.category]) {
      return CATEGORY_SETTINGS[filters.category].maxAge;
    }
    return DEFAULT_MAX_AGE;
  }, [filters.category]);

  // 1. Coat Length Visibility
  const showCoatOption = useMemo(() => {
    if (!filters.category) return false;
    const furryCategories = ['Dogs', 'Cats', 'Small Pets'];
    return furryCategories.includes(filters.category);
  }, [filters.category]);

  // 2. Dynamic Colors based on Category
  const displayColors = useMemo<ColorOption[]>(() => {
    // Basic Colors
    const BLACK = { id: 'Black', label: 'Black', style: { backgroundColor: '#1f2937' }, checkColor: 'white' as const };
    const WHITE = { id: 'White', label: 'White', style: { backgroundColor: '#ffffff', border: '1px solid #e5e7eb' }, checkColor: 'black' as const };
    const BROWN = { id: 'Brown', label: 'Brown', style: { backgroundColor: '#854d0e' }, checkColor: 'white' as const };
    const GREY = { id: 'Grey', label: 'Grey', style: { backgroundColor: '#9ca3af' }, checkColor: 'black' as const };
    const GOLDEN = { id: 'Golden', label: 'Golden', style: { backgroundColor: '#fbbf24' }, checkColor: 'black' as const };
    const CREAM = { id: 'Cream', label: 'Cream', style: { backgroundColor: '#fef3c7' }, checkColor: 'black' as const };
    
    // Vivid Colors
    const RED = { id: 'Red', label: 'Red', style: { backgroundColor: '#ef4444' }, checkColor: 'white' as const };
    const BLUE = { id: 'Blue', label: 'Blue', style: { backgroundColor: '#3b82f6' }, checkColor: 'white' as const };
    const GREEN = { id: 'Green', label: 'Green', style: { backgroundColor: '#22c55e' }, checkColor: 'white' as const };
    const YELLOW = { id: 'Yellow', label: 'Yellow', style: { backgroundColor: '#eab308' }, checkColor: 'black' as const };
    const ORANGE = { id: 'Orange', label: 'Orange', style: { backgroundColor: '#f97316' }, checkColor: 'white' as const };
    
    // Patterns
    const MERLE = { id: 'Blue Merle', label: 'Merle', style: { background: 'radial-gradient(circle at 30% 30%, #9ca3af, #374151)' }, checkColor: 'white' as const };
    const SPOTTED = { id: 'Spotted', label: 'Spotted', style: { backgroundColor: '#fff', backgroundImage: 'radial-gradient(#000 20%, transparent 20%)', backgroundSize: '8px 8px', border: '1px solid #e5e7eb' }, checkColor: 'black' as const };
    const BRINDLE = { id: 'Brindle', label: 'Brindle', style: { background: 'repeating-linear-gradient(45deg, #a16207, #a16207 5px, #1f2937 5px, #1f2937 10px)' }, checkColor: 'white' as const };
    const TRICOLOR = { id: 'Tricolor', label: 'Tricolor', style: { background: 'linear-gradient(135deg, #1f2937 33%, #b45309 33%, #b45309 66%, #ffffff 66%)', border: '1px solid #e5e7eb' }, checkColor: 'white' as const };
    const CALICO = { id: 'Calico', label: 'Calico', style: { background: 'linear-gradient(135deg, #ea580c 33%, #1f2937 33%, #1f2937 66%, #ffffff 66%)' }, checkColor: 'white' as const };
    const SILVER = { id: 'Silver', label: 'Silver', style: { background: 'linear-gradient(135deg, #e5e7eb 0%, #9ca3af 100%)' }, checkColor: 'black' as const };
    const MULTI = { id: 'Multicolor', label: 'Multi', style: { background: 'linear-gradient(135deg, #ef4444 0%, #3b82f6 50%, #22c55e 100%)' }, checkColor: 'white' as const };

    switch (filters.category) {
      case 'Dogs':
        return [BLACK, WHITE, BROWN, GOLDEN, GREY, CREAM, MERLE, SPOTTED, BRINDLE, TRICOLOR];
      case 'Cats':
        return [BLACK, WHITE, BROWN, GREY, ORANGE, CREAM, CALICO, SPOTTED];
      case 'Birds':
        return [GREEN, BLUE, RED, YELLOW, WHITE, GREY, ORANGE, MULTI];
      case 'Reptiles':
        return [GREEN, BROWN, BLACK, GREY, ORANGE, RED, YELLOW];
      case 'Fish':
        return [RED, BLUE, GOLDEN, SILVER, BLACK, WHITE, ORANGE, MULTI];
      case 'Small Pets':
        return [WHITE, BROWN, BLACK, GREY, GOLDEN, SPOTTED];
      default:
        return [BLACK, WHITE, BROWN, GREY, GOLDEN, RED, BLUE, GREEN, SPOTTED];
    }
  }, [filters.category]);

  // 3. Dynamic Sizes
  const displaySizes = useMemo(() => {
    const MICRO = { id: 'micro', label: 'Micro' };
    const SMALL = { id: 'small', label: 'Small' };
    const MEDIUM = { id: 'medium', label: 'Medium' };
    const LARGE = { id: 'large', label: 'Large' };
    const XL = { id: 'xl', label: 'XL' };
    
    const NANO = { id: 'micro', label: 'Nano' };

    switch (filters.category) {
      case 'Dogs':
        return [MICRO, SMALL, MEDIUM, LARGE, XL];
      case 'Cats':
        return [SMALL, MEDIUM, LARGE, XL];
      case 'Birds':
        return [SMALL, MEDIUM, LARGE, XL];
      case 'Small Pets':
        return [SMALL, MEDIUM, LARGE];
      case 'Reptiles':
        return [SMALL, MEDIUM, LARGE, XL];
      case 'Fish':
        return [NANO, SMALL, MEDIUM, LARGE, XL];
      default:
        return [MICRO, SMALL, MEDIUM, LARGE, XL];
    }
  }, [filters.category]);

  const COATS = [
    { id: 'Short', label: 'Short' },
    { id: 'Medium', label: 'Medium' },
    { id: 'Long', label: 'Long' },
    { id: 'Hairless', label: 'Hairless' },
  ];

  const getCategoryIcon = (cat: string) => {
    switch (cat) {
      case 'Dogs': return <Dog className="w-5 h-5" />;
      case 'Cats': return <Cat className="w-5 h-5" />;
      case 'Birds': return <Bird className="w-5 h-5" />;
      case 'Small Pets': return <Rabbit className="w-5 h-5" />;
      case 'Reptiles': return <Turtle className="w-5 h-5" />;
      case 'Fish': return <Fish className="w-5 h-5" />;
      default: return <Dog className="w-5 h-5" />;
    }
  };

  const filteredCities = useMemo(() => {
    if (!filters.location && !citySearch) return [];
    const search = (citySearch || filters.location).toLowerCase();
    return CITIES.filter(city => city.name.toLowerCase().includes(search));
  }, [citySearch, filters.location]);

  // --- Handlers ---

  const findCategoryForBreed = (breedName: string) => {
    for (const [cat, breeds] of Object.entries(BREEDS_BY_CATEGORY)) {
      if (breeds.includes(breedName)) return cat;
    }
    return null;
  };

  const toggleCategory = (cat: string) => {
    const isSelecting = filters.category !== cat;
    const newMaxAge = isSelecting 
        ? (CATEGORY_SETTINGS[cat]?.maxAge || DEFAULT_MAX_AGE) 
        : DEFAULT_MAX_AGE;

    setFilters(prev => ({
        ...prev,
        category: isSelecting ? cat : null,
        breeds: [],
        coat: null,
        color: null,
        size: null,
        ageMin: 0,
        ageMax: newMaxAge
    }));
  };

  const toggleBreed = (breed: string) => {
    setFilters(prev => {
      const isSelected = prev.breeds.includes(breed);
      const newBreeds = isSelected ? prev.breeds.filter(b => b !== breed) : [...prev.breeds, breed];
      
      let newCategory = prev.category;
      if (!newCategory) {
         const foundCategory = findCategoryForBreed(breed);
         if (foundCategory) newCategory = foundCategory;
      }

      let newMaxAge = prev.ageMax;
      if (!prev.category && newCategory) {
          newMaxAge = CATEGORY_SETTINGS[newCategory]?.maxAge || DEFAULT_MAX_AGE;
      }

      return { 
          ...prev, 
          breeds: newBreeds, 
          category: newCategory,
          ageMax: prev.category === newCategory ? prev.ageMax : newMaxAge 
      };
    });
  };

  const updateFilter = (key: keyof FilterState, value: any) => {
    setFilters(prev => ({ ...prev, [key]: value }));
  };

  const resetFilters = () => {
    setFilters({
      category: null,
      breeds: [],
      location: '',
      coordinates: { lat: 56.9496, lng: 24.1052 },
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
    setActiveBreedTab('All');
    setCitySearch('');
  };

  const handleCurrentLocation = () => {
    if (!navigator.geolocation) {
      alert("Geolocation is not supported by your browser");
      return;
    }
    
    setIsLocating(true);
    navigator.geolocation.getCurrentPosition(
      (position) => {
        setFilters(prev => ({
          ...prev,
          location: 'My Location',
          coordinates: {
            lat: position.coords.latitude,
            lng: position.coords.longitude
          }
        }));
        setIsLocating(false);
        setIsLocationOpen(true);
      },
      (error) => {
        console.error(error);
        setIsLocating(false);
        alert("Unable to retrieve your location");
      }
    );
  };

  const handleCitySelect = (city: typeof CITIES[0]) => {
      setFilters(prev => ({
          ...prev,
          location: city.name,
          coordinates: { lat: city.lat, lng: city.lng }
      }));
      setCitySearch('');
  };

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (breedDropdownRef.current && !breedDropdownRef.current.contains(event.target as Node)) {
        setIsBreedOpen(false);
      }
      if (locationDropdownRef.current && !locationDropdownRef.current.contains(event.target as Node)) {
        setIsLocationOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  useEffect(() => {
    setActiveBreedTab('All');
    // Ensure characteristics are closed if category is deselected
    if (!filters.category) {
      setIsCharacteristicsOpen(false);
    }
  }, [filters.category]);

  const activeCategoriesForBreeds = filters.category ? [filters.category] : CATEGORIES;

  const groupedBreeds = activeCategoriesForBreeds
    .map(cat => ({
      category: cat,
      breeds: BREEDS_BY_CATEGORY[cat] || []
    }))
    .filter(group => group.breeds.length > 0)
    .map(group => ({
      ...group,
      breeds: group.breeds.filter(b => b.toLowerCase().includes(breedSearch.toLowerCase()))
    }))
    .filter(group => group.breeds.length > 0);

  const showBreedTabs = !filters.category; 
  
  const displayedGroups = activeBreedTab === 'All'
    ? groupedBreeds
    : groupedBreeds.filter(g => g.category === activeBreedTab);

  const breedTabs = ['All', ...CATEGORIES];

  const isCharacteristicsLocked = !filters.category;

  return (
    <aside className={`flex-shrink-0 bg-white rounded-3xl shadow-xl shadow-gray-200/40 border border-gray-100 p-6 lg:p-7 sticky top-6 self-start ${className}`}>
      
      {/* --- Sidebar Header --- */}
      <div className="flex justify-between items-center mb-6">
        <div className="flex items-center gap-3">
          <div className="p-2.5 bg-primary rounded-xl text-white shadow-lg shadow-primary/30">
            <Filter className="w-5 h-5" />
          </div>
          <span className="font-bold text-xl text-gray-900 tracking-tight">Filters</span>
        </div>
        <button 
          onClick={resetFilters}
          className="text-xs font-semibold text-gray-400 hover:text-primary hover:bg-orange-50 px-3 py-1.5 rounded-full transition-all"
        >
          Reset
        </button>
      </div>

      <div className="space-y-7">
        
        {/* SECTION 1: CONTEXT (Location) */}
        <div ref={locationDropdownRef} className="relative">
          <label className="flex items-center gap-2 text-xs font-bold text-gray-400 uppercase tracking-wider mb-2.5">
             <MapPin className="w-3 h-3" /> Location
          </label>
          
          <div className="relative group">
            <input 
              type="text" 
              value={isLocationOpen ? citySearch : filters.location}
              onChange={(e) => {
                  setCitySearch(e.target.value);
                  if(!isLocationOpen) setIsLocationOpen(true);
                  if(e.target.value === '') updateFilter('location', '');
              }}
              onFocus={() => {
                  setCitySearch(filters.location);
                  setIsLocationOpen(true);
              }}
              placeholder="Start typing city..." 
              className={`w-full p-3.5 pl-10 border-2 rounded-2xl text-gray-700 font-medium focus:outline-none transition-all ${isLocationOpen ? 'bg-white border-primary ring-4 ring-primary/10' : 'bg-gray-50 border-transparent hover:bg-white hover:border-gray-200'}`}
            />
            <Search className={`absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 transition-colors ${isLocationOpen ? 'text-primary' : 'text-gray-400'}`} />
            
            {filters.location && !isLocationOpen && (
               <button onClick={() => updateFilter('location', '')} className="absolute right-10 top-1/2 -translate-y-1/2 p-1 text-gray-400 hover:text-gray-600">
                 <X className="w-3 h-3" />
               </button>
            )}
            
            <button 
              onClick={handleCurrentLocation}
              className={`absolute right-2 top-1/2 -translate-y-1/2 p-1.5 rounded-lg border transition-all shadow-sm ${
                isLocating 
                  ? 'bg-primary/10 border-primary text-primary cursor-wait' 
                  : 'bg-white border-gray-100 hover:border-primary/50 text-gray-400 hover:text-primary'
              }`}
              title="Use my current location"
            >
              {isLocating ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Navigation className="w-3.5 h-3.5" />}
            </button>
          </div>

          {/* Location Popup Modal */}
          {isLocationOpen && (
            <div className="absolute z-50 left-0 w-full mt-3 bg-white rounded-3xl shadow-2xl border border-gray-100 overflow-hidden animate-slide-down origin-top">
               
               {/* Search Results (if typing) */}
               {citySearch && filteredCities.length > 0 && (
                   <div className="max-h-32 overflow-y-auto border-b border-gray-100 scrollbar-hide">
                       {filteredCities.map(city => (
                           <button 
                             key={city.name}
                             onClick={() => handleCitySelect(city)}
                             className="w-full text-left px-4 py-2 hover:bg-gray-50 flex items-center justify-between group"
                           >
                               <span className="text-sm font-medium text-gray-700 group-hover:text-primary">{city.name}</span>
                               <span className="text-xs text-gray-400">{city.country}</span>
                           </button>
                       ))}
                   </div>
               )}

               <div className="flex items-center justify-between p-4 pb-2">
                 <div className="flex items-center gap-2 text-gray-900 font-bold">
                    <MapPin className="w-4 h-4 text-primary" />
                    <span>{filters.location || "Select on map"}</span>
                 </div>
                 <button onClick={() => setIsLocationOpen(false)} className="p-1 hover:bg-gray-100 rounded-full text-gray-400 transition-colors">
                   <X className="w-4 h-4" />
                 </button>
              </div>
              <div className="px-4 py-2">
                 <div className="flex justify-between items-center mb-2">
                    <span className="text-xs font-medium text-gray-500">Distance Radius</span>
                    <span className="text-xs font-bold text-gray-900">{filters.radius} km</span>
                 </div>
                 <input type="range" min="1" max="100" value={filters.radius} onChange={(e) => updateFilter('radius', Number(e.target.value))} className="w-full h-1.5 bg-gray-100 rounded-lg appearance-none cursor-pointer accent-primary" />
              </div>
              {/* Interactive Leaflet Map */}
              <div className="relative h-48 m-4 mt-2 rounded-xl overflow-hidden border border-gray-100 shadow-inner bg-gray-50">
                 {filters.coordinates ? (
                    <LocationMap 
                        lat={filters.coordinates.lat} 
                        lng={filters.coordinates.lng} 
                        radius={filters.radius} 
                    />
                 ) : (
                    <div className="flex items-center justify-center h-full text-gray-400 text-xs">
                        Select a location to view map
                    </div>
                 )}
              </div>
            </div>
          )}
        </div>

        <div className="h-px bg-gray-100 w-full" />

        {/* SECTION 2: THE ANIMAL (Category) */}
        <div>
          <label className="block text-xs font-bold text-gray-400 uppercase tracking-wider mb-3">
            I am looking for
          </label>
          <div className="grid grid-cols-2 gap-2">
            {CATEGORIES.map((cat) => {
              const isSelected = filters.category === cat;
              return (
                <button
                  key={cat}
                  onClick={() => toggleCategory(cat)}
                  className={`flex items-center p-2.5 rounded-xl border-2 transition-all duration-200 ${
                    isSelected
                      ? 'bg-primary/5 border-primary text-primary font-bold shadow-sm'
                      : 'bg-white border-gray-100 text-gray-600 hover:border-gray-200 hover:bg-gray-50'
                  }`}
                >
                  <div className={`mr-2.5 p-1.5 rounded-full transition-colors ${isSelected ? 'bg-primary text-white' : 'bg-gray-100 text-gray-400'}`}>
                    {getCategoryIcon(cat)}
                  </div>
                  <span className="text-xs">{cat}</span>
                  {isSelected && <Check className="w-3.5 h-3.5 ml-auto text-primary" strokeWidth={3} />}
                </button>
              );
            })}
          </div>
        </div>

        {/* SECTION 3: SPECIFICS (Breed) */}
        <div className="relative" ref={breedDropdownRef}>
          <label className="block text-xs font-bold text-gray-400 uppercase tracking-wider mb-2.5">
            Breed
          </label>
          
          <button
            onClick={() => setIsBreedOpen(!isBreedOpen)}
            className={`w-full text-left p-3 rounded-2xl border-2 transition-all flex justify-between items-center ${
              isBreedOpen 
                ? 'bg-white border-primary ring-4 ring-primary/10' 
                : 'bg-gray-50 border-transparent hover:bg-white hover:border-gray-200'
            }`}
          >
            <div className="flex items-center gap-2 overflow-hidden px-1">
               <span className={`font-medium truncate text-sm ${filters.breeds.length > 0 ? 'text-gray-900' : 'text-gray-500'}`}>
                 {filters.breeds.length === 0 
                   ? 'Select breeds...' 
                   : `${filters.breeds[0]}${filters.breeds.length > 1 ? ` +${filters.breeds.length - 1}` : ''}`}
               </span>
            </div>
            {isBreedOpen ? <ChevronUp className="w-4 h-4 text-primary" /> : <ChevronDown className="w-4 h-4 text-gray-400" />}
          </button>

          {isBreedOpen && (
            <div className="absolute z-50 left-0 w-full mt-2 bg-white rounded-2xl shadow-2xl border border-gray-100 overflow-hidden animate-slide-down origin-top">
              <div className="p-2 border-b border-gray-100 bg-gray-50/50">
                  <input 
                    type="text"
                    value={breedSearch}
                    onChange={(e) => setBreedSearch(e.target.value)}
                    placeholder="Search breeds..."
                    className="w-full px-3 py-2 bg-white border border-gray-200 rounded-xl text-sm focus:outline-none focus:border-primary"
                    autoFocus
                  />
              </div>
              
              {showBreedTabs && (
                <div className="flex items-center gap-2 p-2 px-3 overflow-x-auto border-b border-gray-100 scrollbar-hide bg-white">
                  {breedTabs.map(tab => (
                    <button key={tab} onClick={() => setActiveBreedTab(tab)} className={`whitespace-nowrap px-2 py-1 rounded-md text-[10px] font-bold uppercase tracking-wide transition-all ${activeBreedTab === tab ? 'bg-black text-white' : 'bg-gray-100 text-gray-500'}`}>{tab}</button>
                  ))}
                </div>
              )}

              <div className="max-h-48 overflow-y-auto p-1 scrollbar-hide">
                {displayedGroups.length === 0 ? <div className="p-4 text-center text-gray-400 text-xs">No breeds found</div> : displayedGroups.map(group => (
                    <div key={group.category} className="mb-1">
                      {showBreedTabs && activeBreedTab === 'All' && <div className="px-3 py-1 text-[10px] font-bold text-gray-400 uppercase">{group.category}</div>}
                      
                      {group.breeds.map(breed => {
                        const isSelected = filters.breeds.includes(breed);
                        return (
                          <label key={breed} className={`flex items-center px-3 py-2 rounded-lg cursor-pointer hover:bg-gray-50 ${isSelected ? 'text-primary font-medium' : 'text-gray-600'}`}>
                            <div className={`w-4 h-4 rounded border flex items-center justify-center mr-3 ${isSelected ? 'bg-primary border-primary' : 'border-gray-300 bg-white'}`}>
                              {isSelected && <Check className="w-3 h-3 text-white" />}
                            </div>
                            <input type="checkbox" className="hidden" checked={isSelected} onChange={() => toggleBreed(breed)}/>
                            <span className="text-sm">{breed}</span>
                          </label>
                        )
                      })}
                    </div>
                ))}
              </div>
            </div>
          )}
        </div>

        <div className="h-px bg-gray-100 w-full" />

        {/* SECTION 4: CHARACTERISTICS (Age, Gender, Size, Coat, Color) */}
        <div>
           <div className="relative group">
              <button 
                onClick={() => !isCharacteristicsLocked && setIsCharacteristicsOpen(!isCharacteristicsOpen)}
                className={`w-full flex items-center justify-between mb-4 pt-2 transition-all select-none ${isCharacteristicsLocked ? 'cursor-not-allowed' : 'cursor-pointer'}`}
              >
                 <div className={`flex items-center gap-2 text-xs font-bold uppercase tracking-wider transition-colors ${isCharacteristicsLocked ? 'text-gray-300' : 'text-gray-900 group-hover:text-primary'}`}>
                   <Palette className="w-4 h-4" /> 
                   Characteristics
                   {isCharacteristicsLocked && <HelpCircle className="w-3.5 h-3.5 ml-1" />}
                 </div>
                 
                 {!isCharacteristicsLocked && (isCharacteristicsOpen ? <ChevronUp className="w-4 h-4 text-gray-400" /> : <ChevronDown className="w-4 h-4 text-gray-400" />)}
              </button>

              {isCharacteristicsLocked && (
                 <div className="absolute bottom-full left-0 mb-2 w-max max-w-[200px] p-2 bg-gray-800 text-white text-[10px] font-medium rounded-lg shadow-lg opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none z-10">
                    Kindly choose a category or breed to edit appearance
                    <div className="absolute top-full left-6 -translate-x-1/2 border-4 border-transparent border-t-gray-800"></div>
                 </div>
              )}
           </div>
          
          {!isCharacteristicsLocked && isCharacteristicsOpen && (
            <div className="space-y-8 animate-fade-in">
                  
                  {/* Age (Dynamic) */}
                  <div>
                    <div className="flex justify-between items-center mb-3">
                       <div className="flex items-center gap-2">
                         <Calendar className="w-3.5 h-3.5 text-gray-400" />
                         <span className="text-xs font-bold text-gray-500">Age</span>
                       </div>
                       <span className="text-[10px] font-bold text-gray-900 bg-gray-100 px-2 py-1 rounded-md">{filters.ageMin}-{filters.ageMax} yrs</span>
                    </div>
                    <DualRangeSlider 
                      min={0} max={currentMaxAge} 
                      minVal={filters.ageMin} maxVal={filters.ageMax} 
                      onChange={(min, max) => setFilters(prev => ({ ...prev, ageMin: min, ageMax: max }))}
                      unit="Y"
                    />
                  </div>

                  {/* Gender */}
                  <div>
                    <div className="flex items-center gap-2 mb-3">
                        <span className="text-xs font-bold text-gray-500">Gender</span>
                    </div>
                    <div className="grid grid-cols-3 gap-2">
                      {[
                        { id: 'male', label: 'Male', icon: '♂' },
                        { id: 'female', label: 'Female', icon: '♀' },
                        { id: 'unknown', label: 'Unknown', icon: '?' }
                      ].map((g) => {
                        const isSelected = filters.gender === g.id;
                        return (
                          <button 
                            key={g.id}
                            onClick={() => updateFilter('gender', isSelected ? null : g.id)}
                            className={`py-2 px-2 rounded-xl text-xs font-bold transition-all border flex items-center justify-center gap-1.5 ${
                              isSelected
                                ? `bg-gray-900 border-gray-900 text-white` 
                                : 'bg-white border-gray-200 text-gray-600 hover:border-gray-300'
                            }`}
                          >
                            <span className={isSelected ? 'text-white' : 'text-gray-400'}>{g.icon}</span> {g.label}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Size (Dynamic) */}
                  <div>
                    <div className="flex items-center gap-2 mb-3">
                        <Ruler className="w-3.5 h-3.5 text-gray-400" />
                        <span className="text-xs font-bold text-gray-500">Size</span>
                    </div>
                    <div className="flex flex-wrap gap-2 justify-center">
                        {displaySizes.map(s => {
                          const key = s.id as any;
                          const isSelected = filters.size === key;
                          return (
                            <button 
                              key={s.id}
                              onClick={() => updateFilter('size', isSelected ? null : key)}
                              className={`px-3 py-1.5 rounded-full text-xs font-bold transition-all border ${
                                isSelected 
                                  ? 'bg-gray-900 border-gray-900 text-white' 
                                  : 'bg-white border-gray-200 text-gray-600 hover:border-gray-300'
                              }`}
                            >
                              {s.label}
                            </button>
                          )
                        })}
                      </div>
                  </div>

                  {/* Coat Length (Dynamic) */}
                  {showCoatOption && (
                    <div>
                      <div className="flex items-center gap-2 mb-3">
                          <Scissors className="w-3.5 h-3.5 text-gray-400" />
                          <span className="text-xs font-bold text-gray-500">Coat Length</span>
                      </div>
                      <div className="flex flex-wrap gap-2 justify-center">
                          {COATS.map(coat => {
                            const isSelected = filters.coat === coat.id;
                            return (
                              <button
                                key={coat.id}
                                onClick={() => updateFilter('coat', isSelected ? null : coat.id)}
                                className={`px-3 py-1.5 rounded-full text-xs font-bold transition-all border text-center ${
                                  isSelected 
                                    ? 'bg-gray-900 border-gray-900 text-white' 
                                    : 'bg-white border-gray-100 text-gray-500 hover:bg-gray-50'
                                }`}
                              >
                                {coat.label}
                              </button>
                            )
                          })}
                      </div>
                    </div>
                  )}

                  {/* Color & Pattern (Dynamic) */}
                  <div>
                    <div className="flex items-center gap-2 mb-3">
                        <span className="text-xs font-bold text-gray-500">Color & Pattern</span>
                    </div>
                    <div className="flex flex-wrap gap-2.5 justify-center">
                      {displayColors.map((c) => {
                        const isSelected = filters.color === c.id;
                        return (
                          <button 
                            key={c.id} 
                            onClick={() => updateFilter('color', isSelected ? null : c.id)}
                            className={`w-9 h-9 rounded-full shadow-sm hover:scale-105 transition-all relative flex items-center justify-center`}
                            style={c.style}
                            title={c.label}
                          >
                            {isSelected && (
                              <div className={`absolute -inset-1 rounded-full border-2 border-primary`}></div>
                            )}
                            {isSelected && (
                              <Check className={`w-4 h-4 text-${c.checkColor} drop-shadow-md`} strokeWidth={3} />
                            )}
                          </button>
                        );
                      })}
                    </div>
                  </div>
            </div>
          )}
        </div>

        <div className="h-px bg-gray-100 w-full" />

        {/* SECTION 5: THE DEAL (Adoption & Price) */}
        <div>
          <label className="flex items-center gap-2 text-xs font-bold text-gray-400 uppercase tracking-wider mb-3">
             <Coins className="w-3 h-3" /> Price & Adoption
          </label>
          
          <div 
            onClick={() => updateFilter('isAdoption', !filters.isAdoption)}
            className={`cursor-pointer p-4 mb-4 rounded-2xl border-2 transition-all flex items-center justify-between group ${
              filters.isAdoption 
                ? 'bg-orange-50 border-primary shadow-sm' 
                : 'bg-white border-gray-100 hover:border-gray-200'
            }`}
          >
            <div className="flex items-center gap-3">
              <div className={`p-2 rounded-full transition-colors ${filters.isAdoption ? 'bg-primary text-white' : 'bg-gray-100 text-gray-400'}`}>
                <HeartHandshake className="w-5 h-5" />
              </div>
              <div className="flex flex-col">
                <span className={`text-sm font-bold ${filters.isAdoption ? 'text-gray-900' : 'text-gray-600'}`}>Adoption Only</span>
                <span className="text-[10px] text-gray-400 font-medium">Free to good home</span>
              </div>
            </div>
            <div className={`w-11 h-6 rounded-full transition-colors duration-200 relative ${filters.isAdoption ? 'bg-primary' : 'bg-gray-200'}`}>
               <div className={`absolute top-1 left-1 bg-white w-4 h-4 rounded-full transition-transform duration-200 ${filters.isAdoption ? 'translate-x-5' : ''}`}></div>
            </div>
          </div>

          {!filters.isAdoption && (
            <div className="animate-fade-in">
              <div className="flex justify-between items-center mb-4">
                 <span className="text-xs font-semibold text-gray-500">Budget</span>
                 <span className="text-xs font-bold text-gray-900 bg-gray-100 px-2 py-1 rounded-md">
                    €{filters.priceMin} - €{filters.priceMax}
                 </span>
              </div>
              <DualRangeSlider 
                min={0} max={5000} 
                minVal={filters.priceMin} maxVal={filters.priceMax} 
                onChange={(min, max) => setFilters(prev => ({ ...prev, priceMin: min, priceMax: max }))}
                unit="€" step={50}
              />
            </div>
          )}
        </div>

      </div>
    </aside>
  );
};

export default Sidebar;
