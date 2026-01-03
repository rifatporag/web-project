'use client';

import { useState } from 'react';
import Link from 'next/link';
import { FaMapMarkerAlt, FaPhone, FaEnvelope, FaHeart, FaStar, FaSearch, FaFilter, FaArrowRight } from 'react-icons/fa';

export default function SheltersPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedFilter, setSelectedFilter] = useState('all');

  const shelters = [
    {
      id: 1,
      name: 'Happy Paws Rescue',
      location: 'New York, NY',
      distance: '2.3 km',
      phone: '+1 (555) 123-4567',
      email: 'info@happypaws.org',
      rating: 4.8,
      reviews: 342,
      animalsCount: 45,
      image: 'https://storage.googleapis.com/petbacker/images/blog/2018/brutis-retriever-dog-hero.jpeg',
      verified: true,
      specialties: ['Dogs', 'Cats', 'Rabbits'],
      operatingHours: 'Mon-Fri 9AM-6PM',
    },
    {
      id: 2,
      name: 'Fur Friends Foundation',
      location: 'Los Angeles, CA',
      distance: '4.1 km',
      phone: '+1 (555) 234-5678',
      email: 'contact@furfriends.org',
      rating: 4.6,
      reviews: 289,
      animalsCount: 62,
      image: 'https://images.unsplash.com/photo-1587300003388-59208cc962cb?w=800&q=80',
      verified: true,
      specialties: ['Dogs', 'Cats'],
      operatingHours: 'Daily 10AM-5PM',
    },
    {
      id: 3,
      name: 'Compassionate Care Shelter',
      location: 'Chicago, IL',
      distance: '1.8 km',
      phone: '+1 (555) 345-6789',
      email: 'help@cchelter.org',
      rating: 4.7,
      reviews: 156,
      animalsCount: 38,
      image: 'https://images.unsplash.com/photo-1633722715463-d30f4f325e24?w=800&q=80',
      verified: true,
      specialties: ['Dogs', 'Cats', 'Birds'],
      operatingHours: 'Mon-Sun 8AM-7PM',
    },
    {
      id: 4,
      name: 'Wildlife Haven Sanctuary',
      location: 'San Francisco, CA',
      distance: '3.5 km',
      phone: '+1 (555) 456-7890',
      email: 'wildlife@haven.org',
      rating: 4.9,
      reviews: 421,
      animalsCount: 85,
      image: 'https://images.unsplash.com/photo-1558788353-f76d92427f16?w=800&q=80',
      verified: true,
      specialties: ['Birds', 'Exotic Animals'],
      operatingHours: 'Daily 9AM-6PM',
    },
    {
      id: 5,
      name: 'Second Chances Animals',
      location: 'Boston, MA',
      distance: '2.9 km',
      phone: '+1 (555) 567-8901',
      email: 'team@secondchances.org',
      rating: 4.5,
      reviews: 178,
      animalsCount: 52,
      image: 'https://images.unsplash.com/photo-1608848461950-0fed8e50d230?w=800&q=80',
      verified: false,
      specialties: ['Dogs', 'Cats', 'Rabbits'],
      operatingHours: 'Tue-Sun 10AM-5PM',
    },
    {
      id: 6,
      name: 'Pet Paradise Adoption Center',
      location: 'Seattle, WA',
      distance: '5.2 km',
      phone: '+1 (555) 678-9012',
      email: 'adopt@petparadise.com',
      rating: 4.4,
      reviews: 203,
      animalsCount: 71,
      image: 'https://images.unsplash.com/photo-1583511655857-d19db992cb74?w=800&q=80',
      verified: true,
      specialties: ['Dogs', 'Cats'],
      operatingHours: 'Mon-Sat 9AM-6PM',
    },
  ];

  const filteredShelters = shelters.filter((shelter) =>
    shelter.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    shelter.location.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-green-50 to-teal-50">
      {/* Header Section */}
      <div className="relative bg-gradient-to-r from-emerald-700 via-green-700 to-teal-700 text-white overflow-hidden py-20">
        {/* Animated Background */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-10 right-20 w-40 h-40 bg-white rounded-full animate-pulse"></div>
          <div className="absolute bottom-10 left-10 w-32 h-32 bg-white rounded-full animate-pulse delay-75"></div>
          <div className="absolute top-1/2 right-1/4 w-24 h-24 bg-white rounded-full animate-pulse delay-150"></div>
        </div>

        <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h1 className="text-5xl font-black mb-4 bg-clip-text text-transparent bg-gradient-to-r from-white to-emerald-100">
              Find Your Perfect Shelter 🏠
            </h1>
            <p className="text-xl text-white/90 max-w-2xl mx-auto">
              Discover verified animal shelters and rescue centers in your area
            </p>
          </div>

          {/* Search Bar */}
          <div className="max-w-2xl mx-auto">
            <div className="relative group">
              <input
                type="text"
                placeholder="Search by shelter name or location..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full px-6 py-4 bg-white/20 backdrop-blur-sm border-2 border-white/30 rounded-2xl text-white placeholder-white/60 focus:outline-none focus:border-white/60 transition-all duration-300 group-hover:bg-white/30"
              />
              <FaSearch className="absolute right-6 top-1/2 -translate-y-1/2 text-white/60 group-hover:text-white transition-colors" />
            </div>
          </div>
        </div>
      </div>

      {/* Filter Section */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex items-center gap-4 overflow-x-auto pb-4">
          <FaFilter className="text-emerald-600 flex-shrink-0" />
          {['all', 'nearby', 'highest-rated', 'most-animals'].map((filter) => (
            <button
              key={filter}
              onClick={() => setSelectedFilter(filter)}
              className={`px-6 py-3 rounded-full font-semibold whitespace-nowrap transition-all duration-300 transform hover:scale-105 ${
                selectedFilter === filter
                  ? 'bg-gradient-to-r from-emerald-600 to-teal-600 text-white shadow-lg'
                  : 'bg-white text-emerald-700 border-2 border-emerald-200 hover:border-emerald-400'
              }`}
            >
              {filter === 'all' && 'All Shelters'}
              {filter === 'nearby' && '📍 Nearby'}
              {filter === 'highest-rated' && '⭐ Top Rated'}
              {filter === 'most-animals' && '🐾 Most Animals'}
            </button>
          ))}
        </div>
      </div>

      {/* Shelters Grid */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pb-16">
        <div className="space-y-8">
          {filteredShelters.length > 0 ? (
            filteredShelters.map((shelter, index) => (
              <div
                key={shelter.id}
                className="group bg-white rounded-3xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-3 border-2 border-transparent hover:border-emerald-300"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="flex flex-col md:flex-row">
                  {/* Image Section */}
                  <div className="md:w-2/5 h-72 md:h-auto relative overflow-hidden bg-gradient-to-br from-gray-200 to-gray-300">
                    <img
                      src={shelter.image}
                      alt={shelter.name}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>

                    {/* Verified Badge */}
                    {shelter.verified && (
                      <div className="absolute top-4 right-4 bg-gradient-to-r from-green-400 to-emerald-600 text-white font-bold px-4 py-2 rounded-full flex items-center gap-2 shadow-lg animate-pulse">
                        ✓ Verified
                      </div>
                    )}

                    {/* Animals Count Badge */}
                    <div className="absolute top-4 left-4 bg-gradient-to-r from-blue-500 to-cyan-500 text-white font-bold px-4 py-2 rounded-full shadow-lg">
                      🐾 {shelter.animalsCount} Animals
                    </div>
                  </div>

                  {/* Content Section */}
                  <div className="md:w-3/5 p-8 flex flex-col justify-between bg-gradient-to-br from-white to-gray-50">
                    <div>
                      <div className="flex items-start justify-between mb-4">
                        <div className="flex-1">
                          <h3 className="text-3xl font-black text-gray-900 mb-2 group-hover:text-emerald-600 transition-colors duration-300">
                            {shelter.name}
                          </h3>
                          <div className="flex items-center gap-2 text-gray-600 mb-3">
                            <FaMapMarkerAlt className="text-emerald-600" />
                            <span className="font-semibold">{shelter.location}</span>
                            <span className="text-sm text-gray-500">({shelter.distance})</span>
                          </div>
                        </div>

                        {/* Rating */}
                        <div className="text-right">
                          <div className="flex items-center gap-2 mb-2">
                            <FaStar className="text-yellow-400" />
                            <span className="text-2xl font-black text-gray-900">{shelter.rating}</span>
                          </div>
                          <p className="text-xs text-gray-600">{shelter.reviews} reviews</p>
                        </div>
                      </div>

                      {/* Contact Info */}
                      <div className="space-y-2 my-4">
                        <div className="flex items-center gap-3 text-gray-700">
                          <FaPhone className="text-emerald-600 text-lg" />
                          <span className="font-semibold">{shelter.phone}</span>
                        </div>
                        <div className="flex items-center gap-3 text-gray-700">
                          <FaEnvelope className="text-teal-600 text-lg" />
                          <span className="font-semibold">{shelter.email}</span>
                        </div>
                        <div className="text-sm text-gray-600 mt-3">
                          ⏰ {shelter.operatingHours}
                        </div>
                      </div>

                      {/* Specialties */}
                      <div className="flex flex-wrap gap-2 mt-4">
                        {shelter.specialties.map((specialty) => (
                          <span
                            key={specialty}
                            className="px-4 py-2 bg-gradient-to-r from-emerald-50 to-teal-50 text-emerald-700 rounded-full text-sm font-semibold hover:from-emerald-100 hover:to-teal-100 transition-all duration-300"
                          >
                            {specialty}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Action Buttons */}
                    <div className="mt-8 flex flex-col sm:flex-row gap-4">
                      <button className="flex-1 group/btn border-2 border-emerald-300 hover:border-emerald-600 text-emerald-700 hover:text-white font-bold py-4 rounded-xl transition-all duration-300 transform hover:scale-105 hover:shadow-lg hover:bg-emerald-600 flex items-center justify-center gap-2">
                        <FaHeart className="group-hover/btn:scale-125 transition-transform duration-300" />
                        Save Shelter
                      </button>
                      <Link
                        href={`/adopter/shelters/${shelter.id}`}
                        className="flex-1 group/btn bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700 text-white font-bold py-4 rounded-xl transition-all duration-300 transform hover:scale-105 hover:shadow-xl flex items-center justify-center gap-2"
                      >
                        View Shelter
                        <FaArrowRight className="group-hover/btn:translate-x-2 transition-transform duration-300" />
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            ))
          ) : (
            <div className="text-center py-16">
              <h3 className="text-3xl font-bold text-gray-900 mb-4">No Shelters Found</h3>
              <p className="text-gray-600 text-lg">Try adjusting your search criteria</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
