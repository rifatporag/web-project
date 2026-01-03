'use client';

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { FaSearch, FaMapMarkerAlt } from 'react-icons/fa';

export default function FindPetPage() {
  const [petType, setPetType] = useState('Dog');
  const [location, setLocation] = useState('');

  return (
    <div className="bg-white overflow-hidden" style={{ height: 'calc(100vh - 70px)' }}>
      <div className="w-full h-full">
        <div className="grid grid-cols-1 lg:grid-cols-[40%_60%] gap-0 h-full">
          {/* Left Side - Search Form */}
          <div className="z-10 flex items-center justify-center px-4 sm:px-6 lg:px-12 py-8">
            <div className="w-full max-w-lg">
              <div className="mb-6">
                <h1 className="text-4xl lg:text-5xl font-black text-gray-900 leading-tight mb-3">
                  Find your
                  <br />
                  <span className="bg-gradient-to-r from-emerald-600 to-teal-600 bg-clip-text text-transparent">
                    perfect match
                  </span>
                </h1>
                <p className="text-base text-gray-600">
                  Search pets from shelters, breeders & other ID verified sellers
                </p>
              </div>

              {/* Search & Explore Section */}
              <div className="bg-white rounded-3xl shadow-2xl p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-6">Search & Explore</h3>

                {/* Pet Type Dropdown */}
                <div className="mb-5">
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    I am looking for
                  </label>
                  <div className="relative">
                    <select
                      value={petType}
                      onChange={(e) => setPetType(e.target.value)}
                      className="w-full px-5 py-3 border-2 border-gray-200 rounded-xl font-semibold text-gray-900 focus:outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-200 transition-all cursor-pointer appearance-none bg-white"
                    >
                      <option value="Dog">Dog</option>
                      <option value="Cat">Cat</option>
                      <option value="Rabbit">Rabbit</option>
                      <option value="Bird">Bird</option>
                      <option value="Other">Other</option>
                    </select>
                    <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none">
                      <svg className="w-5 h-5 text-gray-900" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                      </svg>
                    </div>
                  </div>
                </div>

                {/* Location Input */}
                <div className="mb-6">
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Nearby...</label>
                  <div className="relative">
                    <FaMapMarkerAlt className="absolute left-4 top-1/2 -translate-y-1/2 text-emerald-600 text-lg" />
                    <input
                      type="text"
                      placeholder="Enter city, state or zip code"
                      value={location}
                      onChange={(e) => setLocation(e.target.value)}
                      className="w-full pl-12 pr-5 py-3 border-2 border-gray-200 rounded-xl font-semibold text-gray-900 placeholder-gray-500 focus:outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-200 transition-all"
                    />
                  </div>
                </div>

                {/* Results Count */}
                <p className="text-sm font-semibold text-gray-600 mb-5">
                  <span className="text-xl font-bold text-emerald-600">14</span> results
                </p>

                {/* Search Button */}
                <Link
                  href="/adopter/browse-pets"
                  className="w-full bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700 text-white font-bold py-3.5 rounded-xl transition-all shadow-lg hover:shadow-xl transform hover:scale-105 flex items-center justify-center gap-3 text-base"
                >
                  <FaSearch className="text-xl" />
                  Search
                </Link>
              </div>
            </div>
          </div>

          {/* Right Side - Pet Image with Quote */}
          <div className="relative h-full overflow-hidden hidden lg:block">
            {/* Background Container */}
            <div className="absolute inset-0 bg-transparent">
              {/* Pet Image */}
              <div className="relative w-full h-full">
                <Image
                  src="/Adobe Express - file.png"
                  alt="Happy Dog"
                  fill
                  className="object-cover object-center"
                  priority
                />
                
                {/* Quote */}
                <div className="absolute left-4 top-1/2 -translate-y-1/2 max-w-md z-10">
                  <svg className="w-12 h-12 text-emerald-600 drop-shadow-lg mb-4" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
                  </svg>
                  <p className="text-2xl font-bold drop-shadow-lg leading-relaxed mb-4">
                    <span className="text-gray-800">Every </span>
                    <span className="text-emerald-600">pet </span>
                    <span className="text-gray-800">deserves a </span>
                    <span className="text-pink-600">loving home</span>
                    <span className="text-gray-800">, and every </span>
                    <span className="text-purple-600">home </span>
                    <span className="text-gray-800">deserves the </span>
                    <span className="text-orange-600">joy </span>
                    <span className="text-gray-800">of a </span>
                    <span className="text-blue-600">pet</span>
                    <span className="text-gray-800">.</span>
                  </p>
                  <p className="text-base font-semibold text-teal-600 drop-shadow-lg">
                    — Paw Match Team
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
