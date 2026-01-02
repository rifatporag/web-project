'use client';

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';

interface FlipCardProps {
  id: number;
  name: string;
  breed: string;
  age: string;
  image: string;
  match: string;
  status: string;
  description: string;
}

export default function FlipPetCard({ id, name, breed, age, image, match, status, description }: FlipCardProps) {
  const [isFlipped, setIsFlipped] = useState(false);

  return (
    <Link href={`/adopter/pet-details/${id}`}>
      <div
        className="h-96 perspective cursor-pointer"
        onMouseEnter={() => setIsFlipped(true)}
        onMouseLeave={() => setIsFlipped(false)}
      >
        <div
          className={`relative w-full h-full transition-transform duration-500 transform-gpu ${
            isFlipped ? '[transform:rotateY(180deg)]' : ''
          }`}
          style={{
            transformStyle: 'preserve-3d',
            transform: isFlipped ? 'rotateY(180deg)' : 'rotateY(0deg)',
          }}
        >
          {/* Front Side */}
          <div
            className="absolute w-full h-full rounded-xl overflow-hidden bg-white shadow-md hover:shadow-2xl"
            style={{ backfaceVisibility: 'hidden' }}
          >
          <div className="relative w-full h-full flex flex-col">
            {/* Pet Image */}
            <div className="relative w-full h-56 bg-gradient-to-br from-gray-100 via-gray-50 to-gray-100 overflow-hidden">
              <Image
                src={image}
                alt={name}
                fill
                className="object-cover group-hover:scale-105 transition-transform duration-300"
              />

              {/* Match Score Badge */}
              <div className="absolute top-3 right-3 bg-white rounded-full px-3 py-1.5 shadow-lg border border-green-100">
                <p className="text-xs font-bold bg-gradient-to-r from-[#22c55e] to-green-500 bg-clip-text text-transparent">
                  {match}
                </p>
              </div>

              {/* Favorite Button */}
              <button className="absolute top-3 left-3 w-9 h-9 rounded-full bg-white shadow-lg flex items-center justify-center hover:bg-red-50 transition-all hover:scale-110">
                <svg
                  className="w-5 h-5 text-gray-400 hover:text-red-500 transition-colors"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"
                  />
                </svg>
              </button>
            </div>

            {/* Pet Info */}
            <div className="p-6 flex flex-col flex-grow bg-gradient-to-b from-white to-green-50">
              <div className="mb-4">
                <h3 className="text-lg font-bold text-gray-900">{name}</h3>
                <p className="text-sm text-[#22c55e] font-medium">{breed}</p>
                <p className="text-xs text-gray-500 mt-1">{age}</p>
              </div>

              {/* Status Badge */}
              <div className="mb-5">
                <span className="inline-block bg-gradient-to-r from-green-50 to-emerald-50 text-[#22c55e] text-xs font-bold px-3 py-1.5 rounded-full border border-green-200">
                  ✓ {status}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Back Side */}
        <div
          className="absolute w-full h-full rounded-xl overflow-hidden bg-gradient-to-br from-[#16a34a] to-green-700 shadow-md hover:shadow-2xl p-6 flex flex-col justify-between"
          style={{ backfaceVisibility: 'hidden', transform: 'rotateY(180deg)' }}
        >
          <div>
            <h3 className="text-xl font-bold text-white mb-4">{name}</h3>
            <p className="text-green-50 text-sm leading-relaxed">{description}</p>
          </div>

          {/* Back Side Stats */}
          <div className="grid grid-cols-2 gap-3 mt-6 pt-6 border-t border-green-600">
            <div className="bg-white bg-opacity-25 rounded-lg p-3 text-center">
              <p className="text-xs text-[#22c55e] font-bold">BREED</p>
              <p className="text-sm text-[#22c55e] font-bold mt-2">{breed.split(' ')[0]}</p>
            </div>
            <div className="bg-white bg-opacity-25 rounded-lg p-3 text-center">
              <p className="text-xs text-[#22c55e] font-bold">AGE</p>
              <p className="text-sm text-[#22c55e] font-bold mt-2">{age.split(' ')[0]}</p>
            </div>
          </div>

          {/* Apply Button - Links to Details Page */}
          <button
            className="w-full mt-6 bg-white hover:bg-gray-100 text-[#16a34a] font-bold py-3 rounded-lg transition-all shadow-md hover:shadow-lg text-center text-sm"
            onClick={(e) => {
              e.preventDefault();
            }}
          >
            View Details
          </button>
        </div>
      </div>
    </div>
    </Link>
  );
}
