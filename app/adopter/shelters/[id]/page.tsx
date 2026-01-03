'use client';

import Link from 'next/link';
import { useMemo, useState } from 'react';
import {
  FaMapMarkerAlt,
  FaPhone,
  FaEnvelope,
  FaStar,
  FaPaw,
  FaClock,
  FaArrowLeft,
  FaHeart,
  FaShareAlt,
  FaTimes,
} from 'react-icons/fa';

const animals = [
  {
    id: 101,
    name: 'Buddy',
    type: 'Dog',
    breed: 'Golden Retriever',
    age: '2 years',
    status: 'Available',
    image: 'https://storage.googleapis.com/petbacker/images/blog/2018/brutis-retriever-dog-hero.jpeg',
  },
  {
    id: 102,
    name: 'Luna',
    type: 'Dog',
    breed: 'Border Collie',
    age: '1 year',
    status: 'Available',
    image: 'https://images.unsplash.com/photo-1517849845537-4d257902454a?w=800&q=80',
  },
  {
    id: 103,
    name: 'Cleo',
    type: 'Cat',
    breed: 'Siamese',
    age: '8 months',
    status: 'Available',
    image: 'https://images.unsplash.com/photo-1513245543132-31f507417b26?w=800&q=80',
  },
  {
    id: 104,
    name: 'Milo',
    type: 'Cat',
    breed: 'Tabby',
    age: '3 years',
    status: 'Pending',
    image: 'https://images.unsplash.com/photo-1518791841217-8f162f1e1131?w=800&q=80',
  },
];

export default function ShelterDetailPage() {
  const [isRatingOpen, setIsRatingOpen] = useState(false);
  const [ratingValue, setRatingValue] = useState(5);
  const [feedback, setFeedback] = useState('');

  // Placeholder shelter data; in real app use params to fetch
  const shelter = useMemo(
    () => ({
      name: 'Happy Paws Rescue',
      location: 'New York, NY',
      distance: '2.3 km',
      phone: '+1 (555) 123-4567',
      email: 'info@happypaws.org',
      rating: 4.8,
      reviews: 342,
      animalsCount: 45,
      verified: true,
      operatingHours: 'Mon-Fri 9AM-6PM',
      about:
        'Happy Paws Rescue is dedicated to providing loving homes for animals in need. We focus on responsible adoption, community education, and lifelong support for pet families.',
      services: ['Adoption Counseling', 'Vaccinations', 'Microchipping', 'Training Guidance'],
      heroImage: 'https://storage.googleapis.com/petbacker/images/blog/2018/brutis-retriever-dog-hero.jpeg',
    }),
    []
  );

  return (
    <>
    <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-green-50 to-teal-50">
      {/* Hero */}
      <div className="relative overflow-hidden">
       
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pb-12 mt-6">
          <div className="relative rounded-3xl overflow-hidden shadow-2xl bg-emerald-900 text-white">
            <div className="absolute inset-0 bg-gradient-to-r from-emerald-900/90 via-emerald-800/80 to-teal-700/70"></div>
            <img src={shelter.heroImage} alt={shelter.name} className="w-full h-72 object-cover opacity-60" />

            <div className="relative p-10 flex flex-col lg:flex-row gap-8 lg:items-center">
              <div className="flex-1 space-y-4">
                <div className="inline-flex items-center gap-3 bg-white/15 px-4 py-2 rounded-full text-sm font-semibold">
                  <span role="img" aria-label="paw">🐾</span> Verified Shelter
                </div>
                <h1 className="text-4xl lg:text-5xl font-black leading-tight">{shelter.name}</h1>
                <p className="text-white/80 text-lg max-w-3xl">{shelter.about}</p>
                <div className="flex flex-wrap gap-4 text-white/90 font-semibold">
                  <span className="inline-flex items-center gap-2"><FaMapMarkerAlt /> {shelter.location}</span>
                  <span className="inline-flex items-center gap-2"><FaClock /> {shelter.operatingHours}</span>
                  <span className="inline-flex items-center gap-2"><FaPaw /> {shelter.animalsCount} animals</span>
                </div>
              </div>

              <div className="w-full lg:w-72 bg-white text-emerald-900 rounded-2xl shadow-xl p-6 space-y-4">
                <div className="flex items-center justify-between">
                  <div className="text-4xl font-black bg-gradient-to-r from-emerald-600 to-teal-600 bg-clip-text text-transparent">
                    {shelter.rating}
                  </div>
                  <FaStar className="text-yellow-400 text-3xl" />
                </div>
                <p className="text-sm text-gray-600">Based on {shelter.reviews} reviews</p>
                <div className="space-y-2 text-sm font-semibold text-gray-800">
                  <div className="flex items-center gap-2">
                    <FaPhone className="text-emerald-600" />
                    {shelter.phone}
                  </div>
                  <div className="flex items-center gap-2">
                    <FaEnvelope className="text-teal-600" />
                    {shelter.email}
                  </div>
                </div>
                <div className="flex gap-3 pt-2">
                  <button className="flex-1 bg-gradient-to-r from-emerald-600 to-teal-600 text-white font-bold py-3 rounded-xl shadow-lg hover:from-emerald-700 hover:to-teal-700 transition-all flex items-center justify-center gap-2">
                    <FaHeart /> Save
                  </button>
                  <button className="flex-1 border-2 border-emerald-200 text-emerald-700 font-bold py-3 rounded-xl hover:border-emerald-500 hover:text-emerald-900 transition-all flex items-center justify-center gap-2">
                    <FaShareAlt /> Share
                  </button>
                  <button
                    onClick={() => setIsRatingOpen(true)}
                    className="flex-1 border-2 border-emerald-500 text-emerald-800 font-bold py-3 rounded-xl hover:bg-emerald-50 transition-all flex items-center justify-center gap-2"
                  >
                    <FaStar className="text-yellow-400" /> Rate
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Details & Services */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pb-6">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 bg-white rounded-3xl shadow-xl p-8 border border-emerald-100">
            <h2 className="text-2xl font-black text-emerald-800 mb-4">About this shelter</h2>
            <p className="text-gray-700 leading-relaxed mb-6">
              {shelter.about}
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="bg-emerald-50 rounded-2xl p-4">
                <p className="text-sm text-emerald-700 font-semibold">Location</p>
                <p className="text-gray-800 font-bold">{shelter.location}</p>
              </div>
              <div className="bg-emerald-50 rounded-2xl p-4">
                <p className="text-sm text-emerald-700 font-semibold">Hours</p>
                <p className="text-gray-800 font-bold">{shelter.operatingHours}</p>
              </div>
              <div className="bg-emerald-50 rounded-2xl p-4">
                <p className="text-sm text-emerald-700 font-semibold">Contact</p>
                <p className="text-gray-800 font-bold">{shelter.phone}</p>
                <p className="text-gray-600">{shelter.email}</p>
              </div>
              <div className="bg-emerald-50 rounded-2xl p-4">
                <p className="text-sm text-emerald-700 font-semibold">Animals</p>
                <p className="text-gray-800 font-bold">{shelter.animalsCount} currently</p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-3xl shadow-xl p-8 border border-emerald-100">
            <h3 className="text-xl font-black text-emerald-800 mb-4">Services</h3>
            <div className="space-y-3">
              {shelter.services.map((service) => (
                <div
                  key={service}
                  className="flex items-center gap-3 bg-emerald-50 text-emerald-800 font-semibold px-4 py-3 rounded-2xl border border-emerald-100"
                >
                  <FaPaw className="text-emerald-600" /> {service}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Available Animals */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pb-14">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-3xl font-black text-emerald-800">Available Animals</h2>
            <p className="text-gray-600">Meet the pets currently looking for a home</p>
          </div>
          <Link
            href="/adopter/browse-pets"
            className="bg-gradient-to-r from-emerald-600 to-teal-600 text-white font-bold px-5 py-3 rounded-xl shadow-lg hover:from-emerald-700 hover:to-teal-700 transition-all"
          >
            Browse All Pets
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {animals.map((pet) => (
            <div
              key={pet.id}
              className="group bg-white rounded-2xl shadow-lg overflow-hidden border border-emerald-100 hover:border-emerald-300 hover:shadow-2xl transition-all duration-300"
            >
              <div className="relative h-56 overflow-hidden">
                <img
                  src={pet.image}
                  alt={pet.name}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute top-4 left-4 bg-emerald-600 text-white font-semibold px-3 py-1 rounded-full text-sm">
                  {pet.status}
                </div>
              </div>
              <div className="p-5 space-y-2">
                <div className="flex items-center justify-between">
                  <h3 className="text-xl font-black text-emerald-800">{pet.name}</h3>
                  <span className="text-sm font-semibold text-emerald-600 bg-emerald-50 px-3 py-1 rounded-full">
                    {pet.type}
                  </span>
                </div>
                <p className="text-gray-700 font-semibold">{pet.breed}</p>
                <p className="text-gray-600">Age: {pet.age}</p>
                <div className="flex gap-3 pt-2">
                  <Link
                    href={`/adopter/pet-details/${pet.id}`}
                    className="flex-1 bg-gradient-to-r from-emerald-600 to-teal-600 text-white font-bold py-2.5 rounded-lg text-center shadow-md hover:from-emerald-700 hover:to-teal-700 transition-all"
                  >
                    View Details
                  </Link>
                  <button className="w-12 h-12 flex items-center justify-center border-2 border-emerald-200 rounded-lg text-emerald-700 hover:border-emerald-500 hover:text-emerald-900 transition-all">
                    <FaHeart />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>

    {/* Rating Modal */}
    {isRatingOpen && (
      <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm px-4">
        <div className="bg-white rounded-3xl shadow-2xl max-w-lg w-full p-6 relative">
          <button
            onClick={() => setIsRatingOpen(false)}
            className="absolute top-4 right-4 text-gray-400 hover:text-gray-700"
            aria-label="Close rating modal"
          >
            <FaTimes />
          </button>
          <div className="mb-4">
            <p className="text-sm font-semibold text-emerald-600">Rate this shelter</p>
            <h3 className="text-2xl font-black text-gray-900">{shelter.name}</h3>
            <p className="text-gray-600 text-sm">Share your experience to help others</p>
          </div>

          <div className="flex items-center gap-2 mb-4">
            {[1, 2, 3, 4, 5].map((star) => (
              <button
                key={star}
                onClick={() => setRatingValue(star)}
                className="text-3xl focus:outline-none"
                aria-label={`Rate ${star} star${star > 1 ? 's' : ''}`}
              >
                <FaStar
                  className={
                    star <= ratingValue
                      ? 'text-yellow-400 drop-shadow'
                      : 'text-gray-300'
                  }
                />
              </button>
            ))}
            <span className="ml-2 text-sm font-semibold text-gray-700">{ratingValue}/5</span>
          </div>

          <textarea
            value={feedback}
            onChange={(e) => setFeedback(e.target.value)}
            rows={4}
            placeholder="Tell us about your visit, staff, and pets..."
            className="w-full border-2 border-emerald-100 focus:border-emerald-400 focus:ring-2 focus:ring-emerald-100 rounded-2xl p-4 text-gray-800 placeholder-gray-400 transition-all mb-4"
          />

          <div className="flex gap-3">
            <button
              onClick={() => setIsRatingOpen(false)}
              className="flex-1 border-2 border-gray-200 text-gray-700 font-bold py-3 rounded-xl hover:border-gray-400 hover:text-gray-900 transition-all"
            >
              Cancel
            </button>
            <button
              onClick={() => setIsRatingOpen(false)}
              className="flex-1 bg-gradient-to-r from-emerald-600 to-teal-600 text-white font-bold py-3 rounded-xl shadow-lg hover:from-emerald-700 hover:to-teal-700 transition-all"
            >
              Submit
            </button>
          </div>
        </div>
      </div>
    )}
    </>
  );
}
