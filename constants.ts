
import { Pet } from './types';

export const MOCK_PETS: Pet[] = [
  {
    id: '1',
    title: 'Lion Mix (updated!)',
    breed: 'Mix',
    category: 'Cats',
    location: 'Zemgales priekšpilsēta, Rīga',
    isAdoption: true,
    currency: '€',
    image: 'https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?auto=format&fit=crop&w=600&q=80',
    tags: ['updated!'],
    gender: 'Male',
    size: 'Medium',
    color: 'Golden',
    coat: 'Medium',
    age: '2 years',
    ageYears: 2
  },
  {
    id: '2',
    title: 'DOG PARROT',
    breed: 'American Hairless Terrier', 
    category: 'Dogs',
    location: 'Tartu mnt 101, Tallinn',
    price: 123,
    currency: '€',
    isAdoption: false,
    image: 'https://images.unsplash.com/photo-1543466835-00a7907e9de1?auto=format&fit=crop&w=600&q=80',
    age: '7y 4m',
    ageYears: 7,
    gender: 'Male',
    size: 'Small',
    color: 'Grey',
    coat: 'Hairless'
  },
  {
    id: '3',
    title: 'Golden Retriever (2 pets)',
    breed: 'Golden Retriever',
    category: 'Dogs',
    location: 'Keila, Harju maakond',
    isAdoption: true,
    currency: '€',
    image: 'https://images.unsplash.com/photo-1552053831-71594a27632d?auto=format&fit=crop&w=600&q=80',
    tags: ['2 pets'],
    gender: 'Female',
    size: 'Large',
    color: 'Golden',
    coat: 'Long',
    age: '3 years',
    ageYears: 3
  },
  {
    id: '4',
    title: 'Persian Princess',
    breed: 'Persian',
    category: 'Cats',
    location: 'Püssi, Ida-Viru County',
    isAdoption: true,
    currency: '€',
    image: 'https://images.unsplash.com/photo-1513245543132-31f507417b26?auto=format&fit=crop&w=600&q=80',
    gender: 'Female',
    size: 'Medium',
    color: 'White',
    coat: 'Long',
    age: '1 year',
    ageYears: 1
  },
  {
    id: '5',
    title: 'Friendly Puppy',
    breed: 'Golden Retriever',
    category: 'Dogs',
    location: 'Turu tn 2, Tartu',
    isAdoption: false,
    price: 500,
    currency: '€',
    image: 'https://images.unsplash.com/photo-1601979031925-424e5d427838?auto=format&fit=crop&w=600&q=80',
    gender: 'Male',
    size: 'Small',
    color: 'Golden',
    coat: 'Short',
    age: '4 months',
    ageYears: 0.3
  },
  {
    id: '6',
    title: 'Talkative Parrot',
    breed: 'Parrot',
    category: 'Birds',
    location: 'Riga, Latvia',
    isAdoption: false,
    price: 50,
    currency: '€',
    image: 'https://images.unsplash.com/photo-1552728089-57bdde30ebd1?auto=format&fit=crop&w=600&q=80',
    gender: 'Male',
    size: 'Small',
    color: 'Red',
    coat: 'Short',
    age: '2 years',
    ageYears: 2
  },
  {
    id: '7',
    title: 'Fast Turtle',
    breed: 'Turtle',
    category: 'Reptiles',
    location: 'Vilnius, Lithuania',
    isAdoption: true,
    currency: '€',
    image: 'https://images.unsplash.com/photo-1437622368342-7a3d73a34c8f?auto=format&fit=crop&w=600&q=80',
    gender: 'Female',
    size: 'Small',
    color: 'Green',
    coat: 'Hairless',
    age: '10 years',
    ageYears: 10
  },
  {
    id: '8',
    title: 'Maine Coon King',
    breed: 'Maine Coon',
    category: 'Cats',
    location: 'Helsinki, Finland',
    isAdoption: false,
    price: 800,
    currency: '€',
    image: 'https://images.unsplash.com/photo-1611250188496-e966043a0629?auto=format&fit=crop&w=600&q=80', // Updated image to a husky-like dog as per screenshot irony or error
    gender: 'Male',
    size: 'Extra Large',
    color: 'Blue Merle',
    coat: 'Long',
    age: '4 years',
    ageYears: 4
  },
  {
    id: '9',
    title: 'Bulldog Puppy',
    breed: 'Bulldog',
    category: 'Dogs',
    location: 'Kaunas, Lithuania',
    isAdoption: false,
    price: 1200,
    currency: '€',
    image: 'https://images.unsplash.com/photo-1583337130417-3346a1be7dee?auto=format&fit=crop&w=600&q=80',
    gender: 'Female',
    size: 'Medium',
    color: 'White',
    coat: 'Short',
    age: '3 months',
    ageYears: 0.25
  },
  {
    id: '10',
    title: 'Small Hamster',
    breed: 'Hamster',
    category: 'Small Pets',
    location: 'Narva, Estonia',
    isAdoption: true,
    currency: '€',
    image: 'https://images.unsplash.com/photo-1425082661705-1834bfd09dca?auto=format&fit=crop&w=600&q=80',
    gender: 'Male',
    size: 'Small',
    color: 'Brown',
    coat: 'Short',
    age: '1 year',
    ageYears: 1
  },
  {
    id: '11',
    title: 'Spotty Dalmatian',
    breed: 'Mix',
    category: 'Dogs',
    location: 'Riga, Latvia',
    isAdoption: true,
    currency: '€',
    image: 'https://images.unsplash.com/photo-1625316708582-7c38734c3121?auto=format&fit=crop&w=600&q=80',
    gender: 'Female',
    size: 'Large',
    color: 'Spotted',
    coat: 'Short',
    age: '1.5 years',
    ageYears: 1.5
  },
  {
    id: '12',
    title: 'Royal Betta Fish',
    breed: 'Betta',
    category: 'Fish',
    location: 'Pärnu, Estonia',
    isAdoption: false,
    price: 25,
    currency: '€',
    image: 'https://images.unsplash.com/photo-1522069169874-c58ec4b76be5?auto=format&fit=crop&w=600&q=80',
    gender: 'Male',
    size: 'Micro',
    color: 'Red',
    coat: 'Short',
    age: '6 months',
    ageYears: 0.5
  }
];

export const CATEGORIES = ['Dogs', 'Cats', 'Birds', 'Small Pets', 'Reptiles', 'Fish'];

export const BREEDS_BY_CATEGORY: Record<string, string[]> = {
  'Dogs': [
    'Golden Retriever', 'American Hairless Terrier', 'Bulldog', 'German Shepherd', 'Poodle', 
    'Labrador Retriever', 'Beagle', 'Rottweiler', 'Dachshund', 'Boxer', 'Siberian Husky', 
    'Great Dane', 'Doberman Pinscher', 'Shih Tzu', 'Boston Terrier', 'Pomeranian', 'Chihuahua', 
    'Pug', 'French Bulldog', 'Corgi', 'Australian Shepherd', 'Border Collie', 'Mix'
  ],
  'Cats': [
    'Persian', 'Siamese', 'Maine Coon', 'Sphynx', 'British Shorthair', 'Ragdoll', 'Bengal', 
    'Abyssinian', 'Scottish Fold', 'Birman', 'Russian Blue', 'Siberian', 'Norwegian Forest',
    'Oriental Shorthair', 'Devon Rex', 'Cornish Rex', 'Mix'
  ],
  'Birds': [
    'Parrot', 'Canary', 'Finch', 'Cockatiel', 'Budgerigar', 'Cockatoo', 'Macaw', 'Lovebird', 
    'Conure', 'African Grey', 'Amazon Parrot', 'Parakeet'
  ],
  'Small Pets': [
    'Hamster', 'Rabbit', 'Guinea Pig', 'Ferret', 'Chinchilla', 'Gerbil', 'Rat', 'Mouse', 
    'Hedgehog', 'Sugar Glider'
  ],
  'Reptiles': [
    'Turtle', 'Gecko', 'Snake', 'Iguana', 'Chameleon', 'Bearded Dragon', 'Tortoise', 
    'Ball Python', 'Leopard Gecko', 'Corn Snake'
  ],
  'Fish': [
    'Goldfish', 'Betta', 'Guppy', 'Tetra', 'Angelfish', 'Cichlid', 'Koi', 'Discus', 'Clownfish', 'Molly'
  ]
};

export const CITIES = [
  // Estonia
  { name: 'Tallinn', country: 'Estonia', lat: 59.4370, lng: 24.7536 },
  { name: 'Tartu', country: 'Estonia', lat: 58.3780, lng: 26.7290 },
  { name: 'Pärnu', country: 'Estonia', lat: 58.3859, lng: 24.4971 },
  { name: 'Narva', country: 'Estonia', lat: 59.3797, lng: 28.1922 },
  { name: 'Viljandi', country: 'Estonia', lat: 58.3639, lng: 25.5900 },
  
  // Latvia
  { name: 'Riga', country: 'Latvia', lat: 56.9496, lng: 24.1052 },
  { name: 'Daugavpils', country: 'Latvia', lat: 55.8747, lng: 26.5356 },
  { name: 'Liepāja', country: 'Latvia', lat: 56.5047, lng: 21.0108 },
  { name: 'Jelgava', country: 'Latvia', lat: 56.6511, lng: 23.7214 },
  { name: 'Jūrmala', country: 'Latvia', lat: 56.9680, lng: 23.7704 },

  // Lithuania
  { name: 'Vilnius', country: 'Lithuania', lat: 54.6872, lng: 25.2797 },
  { name: 'Kaunas', country: 'Lithuania', lat: 54.8985, lng: 23.9036 },
  { name: 'Klaipėda', country: 'Lithuania', lat: 55.7033, lng: 21.1443 },
  { name: 'Šiauliai', country: 'Lithuania', lat: 55.9349, lng: 23.3137 },
  { name: 'Panevėžys', country: 'Lithuania', lat: 55.7348, lng: 24.3575 },

  // Ukraine
  { name: 'Kyiv', country: 'Ukraine', lat: 50.4501, lng: 30.5234 },
  { name: 'Lviv', country: 'Ukraine', lat: 49.8397, lng: 24.0297 },
  { name: 'Odesa', country: 'Ukraine', lat: 46.4825, lng: 30.7233 },
  { name: 'Kharkiv', country: 'Ukraine', lat: 49.9935, lng: 36.2304 },
  { name: 'Dnipro', country: 'Ukraine', lat: 48.4647, lng: 35.0462 }
];
