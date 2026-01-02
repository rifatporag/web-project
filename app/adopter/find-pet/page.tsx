'use client';

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { FaSearch, FaMapMarkerAlt } from 'react-icons/fa';

export default function FindPetPage() {
  const [petType, setPetType] = useState('Dog');
  const [location, setLocation] = useState('');

  return (
    <div className="bg-white overflow-hidden flex items-center h-[95vh]">
      <div className="w-full h-full">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-0 h-full">
          {/* Left Side - Search Form */}
          <div className="z-10 flex items-center justify-center px-4 sm:px-6 lg:px-12 py-8">
            <div className="w-full max-w-lg">
              <div className="mb-12">
                <h1 className="text-6xl lg:text-7xl font-black text-gray-900 leading-tight mb-6">
                  Find your
                  <br />
                  <span className="bg-gradient-to-r from-emerald-600 to-teal-600 bg-clip-text text-transparent">
                    perfect match
                  </span>
                </h1>
                <p className="text-xl text-gray-600">
                  Search pets from shelters, breeders & other ID verified sellers
                </p>
              </div>

              {/* Search & Explore Section */}
              <div className="bg-white rounded-3xl shadow-2xl p-8">
                <h3 className="text-2xl font-bold text-gray-900 mb-8">Search & Explore</h3>

                {/* Pet Type Dropdown */}
                <div className="mb-6">
                  <label className="block text-sm font-semibold text-gray-700 mb-3">
                    I am looking for
                  </label>
                  <div className="relative">
                    <select
                      value={petType}
                      onChange={(e) => setPetType(e.target.value)}
                      className="w-full px-5 py-3.5 border-2 border-gray-200 rounded-xl font-semibold text-gray-900 focus:outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-200 transition-all cursor-pointer appearance-none bg-white"
                    >
                      <option value="Dog">🐕 Dog</option>
                      <option value="Cat">🐈 Cat</option>
                      <option value="Rabbit">🐰 Rabbit</option>
                      <option value="Bird">🦜 Bird</option>
                      <option value="Other">🐾 Other</option>
                    </select>
                    <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none">
                      <svg className="w-5 h-5 text-gray-900" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                      </svg>
                    </div>
                  </div>
                </div>

                {/* Location Input */}
                <div className="mb-8">
                  <label className="block text-sm font-semibold text-gray-700 mb-3">Nearby...</label>
                  <div className="relative">
                    <FaMapMarkerAlt className="absolute left-4 top-1/2 -translate-y-1/2 text-emerald-600 text-lg" />
                    <input
                      type="text"
                      placeholder="Enter city, state or zip code"
                      value={location}
                      onChange={(e) => setLocation(e.target.value)}
                      className="w-full pl-12 pr-5 py-3.5 border-2 border-gray-200 rounded-xl font-semibold text-gray-900 placeholder-gray-500 focus:outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-200 transition-all"
                    />
                  </div>
                </div>

                {/* Results Count */}
                <p className="text-sm font-semibold text-gray-600 mb-6">
                  <span className="text-2xl font-bold text-emerald-600">14</span> results
                </p>

                {/* Search Button */}
                <Link
                  href="/adopter/browse-pets"
                  className="w-full bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700 text-white font-bold py-4 rounded-xl transition-all shadow-lg hover:shadow-xl transform hover:scale-105 flex items-center justify-center gap-3 text-lg"
                >
                  <FaSearch className="text-xl" />
                  Search
                </Link>
              </div>
            </div>
          </div>

          {/* Right Side - Pet Image with Wave Clip Path */}
          <div className="relative h-full overflow-hidden hidden lg:block">
            {/* Wave Clip Path Container */}
            <div
              className="absolute inset-0 bg-gradient-to-br from-gray-50 via-green-50 to-emerald-50"
              style={{
                clipPath: 'polygon(10% 0, 100% 0, 100% 100%, 0 100%, 0 20%, 5% 15%, 10% 20%, 5% 25%, 10% 30%, 5% 35%, 10% 40%, 5% 45%, 10% 50%, 5% 55%, 10% 60%, 5% 65%, 10% 70%, 5% 75%, 10% 80%)',
              }}
            >
              {/* Pet Image */}
              <div className="relative w-full h-full flex items-center justify-center">
                <div className="relative w-[85%] h-[90%]">
                  <Image
                    src="/Adobe Express - file.png"
                    alt="Happy Dog"
                    fill
                    className="object-contain object-center"
                    priority
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
