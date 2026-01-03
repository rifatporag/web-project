'use client';

import Link from 'next/link';
import { FaStar, FaHeart, FaPaw, FaRedo, FaSearch } from 'react-icons/fa';

export default function QuizResultsPage() {
  const recommendations = [
    {
      id: 1,
      name: 'Golden Retriever',
      matchScore: 95,
      reason: 'Perfect match for your lifestyle and activity level',
      image: 'https://images.unsplash.com/photo-1633722715463-d30f4f325e24?w=800&q=80',
    },
    {
      id: 2,
      name: 'Labrador Retriever',
      matchScore: 92,
      reason: 'Great with families and very energetic',
      image: 'https://images.unsplash.com/photo-1579684385127-1ef15d508118?w=800&q=80',
    },
    {
      id: 3,
      name: 'Beagle',
      matchScore: 88,
      reason: 'Good size match with your preferences',
      image: 'https://images.unsplash.com/photo-1505628346881-b72b27e84530?w=800&q=80',
    },
    {
      id: 4,
      name: 'Border Collie',
      matchScore: 85,
      reason: 'Ideal for active individuals',
      image: 'https://images.unsplash.com/photo-1587300003388-59208cc962cb?w=800&q=80',
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-pink-50 to-orange-50">
      {/* Header */}
      <div className="relative bg-gradient-to-r from-emerald-600 via-teal-600 to-cyan-600 text-white overflow-hidden">
        {/* Animated Background Pattern */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-10 left-10 w-32 h-32 bg-white rounded-full animate-pulse"></div>
          <div className="absolute bottom-10 right-10 w-40 h-40 bg-white rounded-full animate-pulse delay-75"></div>
          <div className="absolute top-1/2 left-1/4 w-24 h-24 bg-white rounded-full animate-pulse delay-150"></div>
        </div>

        <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="text-center">
            {/* Trophy Icon */}
            <div className="inline-flex items-center justify-center w-20 h-20 bg-white/20 backdrop-blur-sm rounded-full mb-6 animate-bounce">
              <FaStar className="text-4xl text-yellow-300" />
            </div>
            
            <h1 className="text-5xl font-black mb-4 bg-clip-text text-transparent bg-gradient-to-r from-white to-yellow-200">
              Your Perfect Matches! 🎉
            </h1>
            <p className="text-xl text-white/90 max-w-2xl mx-auto mb-8">
              We've analyzed your preferences and found the perfect furry companions for you
            </p>

          {/* Action Buttons */}
          <div className="flex flex-wrap justify-center gap-4">
            <Link
              href="/adopter/pet-quiz"
              className="group bg-white/20 backdrop-blur-sm hover:bg-white/30 text-white font-bold px-8 py-4 rounded-2xl transition-all duration-300 transform hover:scale-105 hover:shadow-2xl border-2 border-white/30 flex items-center gap-3"
            >
              <FaRedo className="group-hover:rotate-180 transition-transform duration-500" />
              Retake Quiz
            </Link>
            <Link
              href="/adopter/browse-pets"
              className="group bg-white hover:bg-gray-50 text-emerald-600 font-bold px-8 py-4 rounded-2xl transition-all duration-300 transform hover:scale-105 hover:shadow-2xl flex items-center gap-3"
            >
              <FaSearch className="group-hover:scale-125 transition-transform duration-300" />
              Browse All Pets
            </Link>
          </div>
          </div>
        </div>
      </div>

      {/* Recommendations */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 -mt-8">
        <div className="space-y-8">
          {recommendations.map((pet, index) => (
            <div 
              key={pet.id} 
              className="group bg-white rounded-3xl shadow-xl overflow-hidden hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2 border-2 border-transparent hover:border-emerald-500"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="flex flex-col md:flex-row">
                {/* Image */}
                <div className="md:w-2/5 h-72 md:h-auto bg-gradient-to-br from-gray-200 to-gray-300 relative overflow-hidden">
                  <img 
                    src={pet.image} 
                    alt={pet.name} 
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 group-hover:rotate-2" 
                  />
                  {/* Gradient Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                  
                  {/* Badge */}
                  {index === 0 && (
                    <div className="absolute top-4 left-4 bg-gradient-to-r from-yellow-400 to-orange-500 text-white font-bold px-4 py-2 rounded-full flex items-center gap-2 shadow-lg animate-pulse">
                      <FaStar /> Best Match
                    </div>
                  )}

                  {/* Pet Name Overlay */}
                  <div className="absolute bottom-0 left-0 right-0 p-6 text-white transform translate-y-full group-hover:translate-y-0 transition-transform duration-500">
                    <h3 className="text-3xl font-black drop-shadow-lg flex items-center gap-2">
                      <FaPaw className="text-emerald-400" />
                      {pet.name}
                    </h3>
                  </div>
                </div>

                {/* Content */}
                <div className="md:w-3/5 p-8 flex flex-col justify-between bg-gradient-to-br from-white to-gray-50">
                  <div>
                    <div className="flex items-start justify-between mb-6">
                      <div>
                        <h3 className="text-3xl font-black text-gray-900 mb-2 group-hover:text-emerald-600 transition-colors duration-300">
                          {pet.name}
                        </h3>
                        <p className="text-gray-600 italic">{pet.reason}</p>
                      </div>
                      <div className="text-right">
                        <div className="relative inline-block">
                          <div className="text-5xl font-black bg-gradient-to-r from-emerald-600 to-teal-600 bg-clip-text text-transparent animate-pulse">
                            {pet.matchScore}%
                          </div>
                          <div className="absolute -top-2 -right-2 w-4 h-4 bg-emerald-500 rounded-full animate-ping"></div>
                        </div>
                        <p className="text-gray-600 text-sm font-semibold mt-1">Match Score</p>
                      </div>
                    </div>

                    {/* Progress Bar with Animation */}
                    <div className="relative w-full bg-gray-200 rounded-full h-3 overflow-hidden shadow-inner">
                      <div
                        className="absolute top-0 left-0 h-full bg-gradient-to-r from-emerald-500 via-teal-500 to-cyan-500 rounded-full transition-all duration-1000 ease-out shadow-lg"
                        style={{ width: `${pet.matchScore}%` }}
                      >
                        <div className="absolute inset-0 bg-white/30 animate-pulse"></div>
                      </div>
                    </div>

                    {/* Features */}
                    <div className="mt-6 flex flex-wrap gap-2">
                      <span className="px-4 py-2 bg-emerald-100 text-emerald-700 rounded-full text-sm font-semibold">
                        🏠 Family Friendly
                      </span>
                      <span className="px-4 py-2 bg-blue-100 text-blue-700 rounded-full text-sm font-semibold">
                        🎾 Active
                      </span>
                      <span className="px-4 py-2 bg-purple-100 text-purple-700 rounded-full text-sm font-semibold">
                        ❤️ Affectionate
                      </span>
                    </div>
                  </div>

                  {/* Buttons */}
                  <div className="mt-8 flex gap-4">
                    <Link
                      href="/adopter/browse-pets"
                      className="flex-1 group/btn border-2 border-gray-300 hover:border-emerald-500 text-gray-900 hover:text-emerald-600 font-bold py-4 rounded-xl text-center transition-all duration-300 transform hover:scale-105 hover:shadow-lg flex items-center justify-center gap-2"
                    >
                      <FaSearch className="group-hover/btn:scale-125 transition-transform duration-300" />
                      View Similar
                    </Link>
                    <Link
                      href="/adopter/adoption-application"
                      className="flex-1 group/btn bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700 text-white font-bold py-4 rounded-xl text-center transition-all duration-300 transform hover:scale-105 hover:shadow-xl flex items-center justify-center gap-2"
                    >
                      <FaHeart className="group-hover/btn:scale-125 transition-transform duration-300" />
                      Learn More
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
