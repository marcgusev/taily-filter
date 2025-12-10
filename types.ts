
export interface Pet {
  id: string;
  title: string;
  breed: string;
  category: string;
  location: string;
  price?: number;
  currency: string;
  isAdoption: boolean;
  image: string;
  gender?: 'Male' | 'Female' | 'Unknown';
  size?: 'Micro' | 'Small' | 'Medium' | 'Large' | 'Extra Large';
  color?: string;
  coat?: 'Short' | 'Medium' | 'Long' | 'Hairless';
  age?: string;
  ageYears?: number;
  tags?: string[];
}

export interface FilterState {
  category: string | null;
  breeds: string[];
  location: string;
  coordinates: { lat: number; lng: number } | null;
  radius: number;
  gender: 'male' | 'female' | 'unknown' | null;
  size: 'micro' | 'small' | 'medium' | 'large' | 'xl' | null;
  color: string | null;
  coat: string | null;
  priceMin: number;
  priceMax: number;
  isAdoption: boolean;
  ageMin: number;
  ageMax: number;
}
