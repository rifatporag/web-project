'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import { FaHeart, FaShare, FaArrowLeft, FaMapMarkerAlt, FaVenusMars, FaCalendar, FaSyringe, FaBone } from 'react-icons/fa';

// Sample pet data - in a real app, this would come from a database
const petsDatabase = {
  '1': {
    id: 1,
    name: 'Max',
    breed: 'Golden Retriever',
    age: '2 years',
    gender: 'Male',
    weight: '65 lbs',
    location: 'San Francisco, CA',
    adoptionFee: '150',
    image: '/Depth 7, Frame 0.png',
    description: 'Max is a friendly and energetic Golden Retriever who loves to play fetch and go on long walks. He\'s great with kids and other pets, making him the perfect family companion. Max has been well-trained and knows several commands.',
    personality: ['Friendly', 'Energetic', 'Playful', 'Loyal', 'Smart', 'Gentle'],
    health: {
      vaccinated: true,
      neutered: true,
      healthChecked: true,
      microchipped: true,
    },
    details: {
      color: 'Golden',
      size: 'Large',
      energy: 'High',
      compatibility: 'Good with children and other pets',
    },
  },
  '2': {
    id: 2,
    name: 'Bella',
    breed: 'Persian Cat',
    age: '3 years',
    gender: 'Female',
    weight: '8 lbs',
    location: 'New York, NY',
    adoptionFee: '100',
    image: '/Depth 7, Frame 0 (1).png',
    description: 'Bella is a calm and affectionate Persian cat who enjoys quiet afternoons and gentle petting. She\'s perfect for someone looking for a peaceful companion with a loving personality.',
    personality: ['Calm', 'Affectionate', 'Lazy', 'Gentle', 'Sweet', 'Independent'],
    health: {
      vaccinated: true,
      neutered: true,
      healthChecked: true,
      microchipped: true,
    },
    details: {
      color: 'White',
      size: 'Small',
      energy: 'Low',
      compatibility: 'Better with calm environment',
    },
  },
  '3': {
    id: 3,
    name: 'Charlie',
    breed: 'Labrador Mix',
    age: '1 year',
    gender: 'Male',
    weight: '50 lbs',
    location: 'Los Angeles, CA',
    adoptionFee: '200',
    image: '/Depth 7, Frame 0 (2).png',
    description: 'Charlie is an energetic, loyal, and smart Labrador mix who loves learning new tricks. He\'s always ready for an adventure and will be your best friend.',
    personality: ['Energetic', 'Loyal', 'Smart', 'Playful', 'Trainable', 'Affectionate'],
    health: {
      vaccinated: true,
      neutered: false,
      healthChecked: true,
      microchipped: true,
    },
    details: {
      color: 'Black & White',
      size: 'Large',
      energy: 'Very High',
      compatibility: 'Great with active families',
    },
  },
};

export default function PetDetailsPage() {
  const params = useParams();
  const petId = params.id as string;
  const [isFavorite, setIsFavorite] = useState(false);

  // Get pet data from database
  const pet = petsDatabase[petId as keyof typeof petsDatabase];

  if (!pet) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Pet not found</h1>
          <Link href="/adopter/browse-pets" className="text-emerald-600 hover:text-emerald-700 font-semibold">
            ← Back to browse
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-white via-emerald-50 to-teal-50">

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Side - Pet Image */}
          <div className="lg:col-span-1">
            <div className="sticky top-32 space-y-4">
              {/* Main Image */}
              <div className="relative rounded-3xl overflow-hidden shadow-2xl bg-gradient-to-br from-emerald-100 to-teal-100 h-96">
                <Image
                  src={pet.image}
                  alt={pet.name}
                  fill
                  className="object-cover"
                  priority
                />
                {/* Favorite Button */}
                <button
                  onClick={() => setIsFavorite(!isFavorite)}
                  className="absolute top-4 right-4 w-12 h-12 rounded-full bg-white shadow-lg flex items-center justify-center hover:scale-110 transition-transform"
                >
                  <FaHeart className={`text-2xl ${isFavorite ? 'text-red-500' : 'text-gray-400'}`} />
                </button>

                {/* Status Badge */}
                <div className="absolute bottom-4 left-4 bg-gradient-to-r from-emerald-500 to-teal-500 text-white font-bold px-4 py-2 rounded-full shadow-lg">
                  ✓ Available
                </div>
              </div>

              {/* Quick Info Cards */}
              <div className="grid grid-cols-2 gap-3">
                <div className="bg-white rounded-2xl p-4 shadow-lg border-2 border-emerald-100">
                  <p className="text-xs text-gray-600 font-semibold mb-1">WEIGHT</p>
                  <p className="text-lg font-bold text-gray-900">{pet.weight}</p>
                </div>
                <div className="bg-white rounded-2xl p-4 shadow-lg border-2 border-emerald-100">
                  <p className="text-xs text-gray-600 font-semibold mb-1">ADOPTION FEE</p>
                  <p className="text-lg font-bold text-emerald-600">BDT {pet.adoptionFee}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Side - Details */}
          <div className="lg:col-span-2 space-y-8">
            {/* Name and Basic Info */}
            <div>
              <h1 className="text-5xl lg:text-6xl font-black text-gray-900 mb-2">{pet.name}</h1>
              <p className="text-2xl text-emerald-600 font-bold mb-6">{pet.breed}</p>

              {/* Info Grid */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-2xl p-4 border-2 border-blue-200">
                  <div className="flex items-center gap-2 mb-2">
                    <FaCalendar className="text-blue-600" />
                    <span className="text-xs font-semibold text-gray-600">AGE</span>
                  </div>
                  <p className="text-lg font-bold text-gray-900">{pet.age}</p>
                </div>

                <div className="bg-gradient-to-br from-pink-50 to-pink-100 rounded-2xl p-4 border-2 border-pink-200">
                  <div className="flex items-center gap-2 mb-2">
                    <FaVenusMars className="text-pink-600" />
                    <span className="text-xs font-semibold text-gray-600">GENDER</span>
                  </div>
                  <p className="text-lg font-bold text-gray-900">{pet.gender}</p>
                </div>

                <div className="bg-gradient-to-br from-orange-50 to-orange-100 rounded-2xl p-4 border-2 border-orange-200">
                  <div className="flex items-center gap-2 mb-2">
                    <FaBone className="text-orange-600" />
                    <span className="text-xs font-semibold text-gray-600">SIZE</span>
                  </div>
                  <p className="text-lg font-bold text-gray-900">{pet.details.size}</p>
                </div>

                <div className="bg-gradient-to-br from-purple-50 to-purple-100 rounded-2xl p-4 border-2 border-purple-200">
                  <div className="flex items-center gap-2 mb-2">
                    <FaMapMarkerAlt className="text-purple-600" />
                    <span className="text-xs font-semibold text-gray-600">LOCATION</span>
                  </div>
                  <p className="text-sm font-bold text-gray-900">{pet.location}</p>
                </div>
              </div>
            </div>

            {/* Description */}
            <div>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">About {pet.name}</h2>
              <p className="text-gray-600 text-lg leading-relaxed">
                {pet.description}
              </p>
            </div>

            {/* Personality Traits */}
            <div>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Personality</h2>
              <div className="flex flex-wrap gap-3">
                {pet.personality.map((trait) => (
                  <span
                    key={trait}
                    className="bg-gradient-to-r from-emerald-500 to-teal-500 text-white font-bold px-5 py-2.5 rounded-full shadow-lg hover:shadow-xl transition-shadow"
                  >
                    ✨ {trait}
                  </span>
                ))}
              </div>
            </div>

            {/* Health Information */}
            <div>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Health Status</h2>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {Object.entries(pet.health).map(([key, value]) => (
                  <div key={key} className="bg-white rounded-2xl p-4 shadow-lg border-2 border-emerald-100">
                    <div className="flex items-center gap-2 mb-2">
                      <div className={`w-3 h-3 rounded-full ${value ? 'bg-green-500' : 'bg-gray-300'}`} />
                      <span className="text-xs font-bold text-gray-600 uppercase">
                        {key.replace(/([A-Z])/g, ' $1').trim()}
                      </span>
                    </div>
                    <p className={`font-bold ${value ? 'text-green-600' : 'text-gray-600'}`}>
                      {value ? '✓ Yes' : '✗ No'}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Additional Details */}
            <div>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Details</h2>
              <div className="bg-white rounded-2xl p-6 shadow-lg border-2 border-emerald-100">
                <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
                  <div>
                    <p className="text-sm font-bold text-gray-600 uppercase mb-2">Color</p>
                    <p className="text-lg font-bold text-gray-900">{pet.details.color}</p>
                  </div>
                  <div>
                    <p className="text-sm font-bold text-gray-600 uppercase mb-2">Energy Level</p>
                    <p className="text-lg font-bold text-gray-900">{pet.details.energy}</p>
                  </div>
                  <div className="col-span-2 md:col-span-1">
                    <p className="text-sm font-bold text-gray-600 uppercase mb-2">Compatibility</p>
                    <p className="text-lg font-bold text-gray-900">{pet.details.compatibility}</p>
                  </div>
                </div>
              </div>
            </div>

            {/* CTA Buttons */}
            <div className="grid grid-cols-2 gap-4 pt-8">
              <button className="bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700 text-white font-bold py-4 rounded-2xl transition-all shadow-lg hover:shadow-xl transform hover:scale-105">
                💬 Contact Shelter
              </button>
              <Link
                href={`/adopter/adoption-application?petId=${pet.id}`}
                className="bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-600 hover:to-orange-600 text-white font-bold py-4 rounded-2xl transition-all shadow-lg hover:shadow-xl transform hover:scale-105 flex items-center justify-center gap-2"
              >
                <FaHeart /> Apply Now
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
