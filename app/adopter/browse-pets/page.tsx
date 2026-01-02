'use client';

import Link from 'next/link';
import FlipPetCard from '@/app/components/FlipPetCard';
import { FaSearch, FaPaw, FaFilter, FaSortAmountDown } from 'react-icons/fa';
import { MdPets } from 'react-icons/md';
import { HiSparkles } from 'react-icons/hi';

export default function BrowsePetsPage() {
  const pets = [
    {
      id: 1,
      name: 'Max',
      breed: 'Golden Retriever',
      age: '2 years',
      image: '/Depth 7, Frame 0.png',
      match: '95% Match',
      status: 'Available',
      description: 'Max is a friendly and energetic Golden Retriever who loves to play fetch and go on long walks. He\'s great with kids and other pets, making him the perfect family companion.',
    },
    {
      id: 2,
      name: 'Bella',
      breed: 'Persian Cat',
      age: '3 years',
      image: '/Depth 7, Frame 0 (1).png',
      match: '88% Match',
      status: 'Available',
      description: 'Bella is a calm and affectionate Persian cat who enjoys quiet afternoons and gentle petting. She\'s perfect for someone looking for a peaceful companion.',
    },
    {
      id: 3,
      name: 'Charlie',
      breed: 'Labrador Mix',
      age: '1 year',
      image: '/Depth 7, Frame 0 (2).png',
      match: '92% Match',
      status: 'Available',
      description: 'Charlie is an energetic, loyal, and smart Labrador mix who loves learning new tricks. He\'s always ready for an adventure and will be your best friend.',
    },
    {
      id: 4,
      name: 'Luna',
      breed: 'Siberian Husky',
      age: '2 years',
      image: '/Depth 7, Frame 0 (3).png',
      match: '90% Match',
      status: 'Available',
      description: 'Luna is a beautiful and playful Husky with striking blue eyes. She loves the outdoors and would thrive with an active family who enjoys hiking and running.',
    },
    {
      id: 5,
      name: 'Rocky',
      breed: 'German Shepherd',
      age: '4 years',
      image: '/Depth 7, Frame 0.png',
      match: '87% Match',
      status: 'Available',
      description: 'Rocky is a loyal and protective German Shepherd with excellent training. He\'s calm, intelligent, and makes an excellent family guardian and companion.',
    },
    {
      id: 6,
      name: 'Daisy',
      breed: 'Beagle',
      age: '3 years',
      image: '/A happy dog being held by its owner..png',
      match: '93% Match',
      status: 'Available',
      description: 'Daisy is a sweet and curious Beagle with a nose for adventure. She loves exploring, playing with toys, and cuddling up after a long day of fun.',
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-green-50 to-gray-50">
      {/* Hero Header */}
      <div className="relative bg-gradient-to-br from-emerald-700 via-green-800 to-teal-900 text-white overflow-hidden">
        {/* Animated Background Pattern */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-10 left-10 animate-pulse">
            <FaPaw className="text-6xl text-white" />
          </div>
          <div className="absolute bottom-20 right-20 animate-pulse delay-75">
            <MdPets className="text-8xl text-white" />
          </div>
          <div className="absolute top-1/2 left-1/3 animate-bounce">
            <FaPaw className="text-4xl text-white" />
          </div>
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="flex flex-col md:flex-row justify-between items-center gap-8">
            <div className="text-center md:text-left">
              <div className="flex items-center gap-3 justify-center md:justify-start mb-4">
                <HiSparkles className="text-4xl text-yellow-300 animate-pulse" />
                <h1 className="text-5xl md:text-6xl font-extrabold bg-gradient-to-r from-white via-green-100 to-emerald-200 bg-clip-text text-transparent">
                  Find Your Perfect Companion
                </h1>
              </div>
              <p className="mt-4 text-xl text-emerald-100 font-medium">
                Discover amazing pets ready for their forever home
              </p>
            </div>
            <Link
              href="/adopter/pet-quiz"
              className="group relative bg-white hover:bg-gradient-to-r hover:from-yellow-400 hover:to-orange-400 text-emerald-800 font-bold px-10 py-5 rounded-2xl transition-all shadow-2xl hover:shadow-yellow-500/50 transform hover:scale-110 flex items-center gap-3"
            >
              <HiSparkles className="text-2xl group-hover:text-white transition-colors" />
              <span className="group-hover:text-white transition-colors">Take Pet Quiz</span>
            </Link>
          </div>

          {/* Modern Filters */}
          <div className="mt-10 grid grid-cols-1 md:grid-cols-4 gap-5">
            {/* Type Filter */}
            <div className="relative group">
              <select className="w-full px-5 py-4 bg-white/25 backdrop-blur-md border-2 border-emerald-400/40 rounded-2xl text-white font-semibold focus:outline-none focus:ring-4 focus:ring-emerald-300/50 focus:bg-white/35 focus:border-white/60 transition-all shadow-xl hover:shadow-2xl hover:bg-white/30 cursor-pointer appearance-none">
                <option className="text-gray-900 bg-white">All Types</option>
                <option className="text-gray-900 bg-white">Dogs</option>
                <option className="text-gray-900 bg-white">Cats</option>
                <option className="text-gray-900 bg-white">Other</option>
              </select>
              <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none">
                <svg className="w-5 h-5 text-emerald-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </div>
            </div>

            {/* Age Filter */}
            <div className="relative group">
              <select className="w-full px-5 py-4 bg-white/25 backdrop-blur-md border-2 border-emerald-400/40 rounded-2xl text-white font-semibold focus:outline-none focus:ring-4 focus:ring-emerald-300/50 focus:bg-white/35 focus:border-white/60 transition-all shadow-xl hover:shadow-2xl hover:bg-white/30 cursor-pointer appearance-none">
                <option className="text-gray-900 bg-white">All Ages</option>
                <option className="text-gray-900 bg-white">Puppy/Kitten</option>
                <option className="text-gray-900 bg-white">Young</option>
                <option className="text-gray-900 bg-white">Adult</option>
                <option className="text-gray-900 bg-white">Senior</option>
              </select>
              <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none">
                <svg className="w-5 h-5 text-emerald-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </div>
            </div>

            {/* Search Input */}
            <div className="relative group">
              <FaSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-emerald-300 text-lg pointer-events-none group-focus-within:text-white transition-colors" />
              <input
                type="text"
                placeholder="Search by breed..."
                className="w-full pl-12 pr-5 py-4 bg-white/25 backdrop-blur-md border-2 border-emerald-400/40 rounded-2xl text-white placeholder-emerald-200 font-semibold focus:outline-none focus:ring-4 focus:ring-emerald-300/50 focus:bg-white/35 focus:border-white/60 transition-all shadow-xl hover:shadow-2xl hover:bg-white/30"
              />
            </div>

            {/* Search Button */}
            <button className="group relative px-6 py-4 bg-gradient-to-r from-yellow-400 to-orange-500 hover:from-yellow-500 hover:to-orange-600 text-white font-bold rounded-2xl transition-all shadow-2xl hover:shadow-orange-500/50 transform hover:scale-105 flex items-center justify-center gap-3 overflow-hidden">
              <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300"></div>
              <FaSearch className="text-xl relative z-10" />
              <span className="relative z-10">Search</span>
            </button>
          </div>
        </div>
      </div>

      {/* Results Count */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex items-center justify-between">
          <p className="text-gray-600 font-medium flex items-center gap-3">
            <MdPets className="text-3xl text-emerald-600" />
            <span className="text-2xl font-bold text-emerald-700">{pets.length}</span>
            <span className="text-lg">pets available for adoption</span>
          </p>
          <div className="relative group">
            <FaSortAmountDown className="absolute left-4 top-1/2 -translate-y-1/2 text-emerald-600 text-lg pointer-events-none" />
            <select className="pl-11 pr-10 py-3 border-2 border-emerald-200 rounded-xl bg-white font-semibold text-gray-700 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 shadow-md hover:shadow-lg transition-all cursor-pointer appearance-none">
              <option>Sort: Best Match</option>
              <option>Sort: Newest</option>
              <option>Sort: Age (Low to High)</option>
              <option>Sort: Age (High to Low)</option>
            </select>
            <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none">
              <svg className="w-4 h-4 text-emerald-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </svg>
            </div>
          </div>
        </div>
      </div>

      {/* Pet Grid with Flip Cards */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {pets.map((pet) => (
            <FlipPetCard
              key={pet.id}
              id={pet.id}
              name={pet.name}
              breed={pet.breed}
              age={pet.age}
              image={pet.image}
              match={pet.match}
              status={pet.status}
              description={pet.description}
            />
          ))}
        </div>
      </div>

      {/* Load More Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16 text-center">
        <button className="bg-gradient-to-r from-[#22c55e] to-[#16a34a] hover:from-[#16a34a] hover:to-green-700 text-white font-bold px-12 py-4 rounded-xl transition-all shadow-lg hover:shadow-xl transform hover:scale-105">
          Load More Pets
        </button>
      </div>
    </div>
  );
}
