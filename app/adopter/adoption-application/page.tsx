'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { FaArrowLeft, FaCheckCircle, FaUser, FaHome, FaPaw, FaHeart } from 'react-icons/fa';

export default function AdoptionApplicationPage() {
  const searchParams = useSearchParams();
  const petId = searchParams.get('petId') || 'Unknown Pet';
  
  const [currentSection, setCurrentSection] = useState(1);
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    address: '',
    city: '',
    state: '',
    zipCode: '',
    housing: '',
    landlordPermit: false,
    outdoorSpace: '',
    petExperience: '',
    references: '',
    children: '',
    householdMembers: '',
    otherPets: '',
    agreeHomeVisit: false,
    agreeProperCare: false,
  });

  const handleChange = (e: any) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
    }));
  };

  const handleSubmit = (e: any) => {
    e.preventDefault();
    console.log('Application submitted:', formData);
    // Here you would send the data to your backend
  };

  const isSection1Complete = formData.firstName && formData.lastName && formData.email && formData.phone && formData.address;
  const isSection2Complete = formData.housing && formData.outdoorSpace;
  const isSection3Complete = formData.petExperience && formData.children;

  const sections = [
    { id: 1, name: 'Personal', icon: FaUser },
    { id: 2, name: 'Housing', icon: FaHome },
    { id: 3, name: 'Pet Info', icon: FaPaw },
    { id: 4, name: 'Agreement', icon: FaHeart },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-teal-50 to-cyan-50">
      {/* Header */}
      <div className="sticky top-0 z-40 bg-white/80 backdrop-blur-xl border-b border-emerald-200/50 shadow-md">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center justify-between mb-6">
            <Link
              href="/adopter/pet-details"
              className="flex items-center gap-2 text-emerald-600 hover:text-emerald-700 font-semibold transition-colors"
            >
              <FaArrowLeft /> Back
            </Link>
            <div className="text-center flex-1">
              <h1 className="text-3xl font-black text-gray-900">Adoption Application</h1>
              <p className="text-sm text-emerald-600 font-semibold mt-1">Applying for Pet #{petId}</p>
            </div>
            <div className="w-12"></div>
          </div>

          {/* Progress Indicators */}
          <div className="flex gap-2 sm:gap-4">
            {sections.map((section) => {
              const isComplete = 
                (section.id === 1 && isSection1Complete) ||
                (section.id === 2 && isSection2Complete) ||
                (section.id === 3 && isSection3Complete) ||
                (section.id === 4 && formData.agreeHomeVisit && formData.agreeProperCare);
              
              const Icon = section.icon;
              
              return (
                <button
                  key={section.id}
                  onClick={() => setCurrentSection(section.id)}
                  className={`flex-1 py-3 px-4 rounded-xl font-bold transition-all flex items-center justify-center gap-2 ${
                    currentSection === section.id
                      ? 'bg-gradient-to-r from-emerald-600 to-teal-600 text-white shadow-lg'
                      : isComplete
                      ? 'bg-emerald-100 text-emerald-700 hover:bg-emerald-200'
                      : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                  }`}
                >
                  <Icon className="text-lg" />
                  <span className="hidden sm:inline">{section.name}</span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Form */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Section 1: Personal Information */}
          {currentSection === 1 && (
            <div className="bg-white rounded-3xl shadow-2xl p-8 sm:p-10 animate-fadeIn">
              <div className="flex items-center gap-3 mb-8">
                <FaUser className="text-3xl text-emerald-600" />
                <h2 className="text-3xl font-black text-gray-900">Personal Information</h2>
              </div>

              <div className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-bold text-gray-700 mb-2">First Name *</label>
                    <input
                      type="text"
                      name="firstName"
                      value={formData.firstName}
                      onChange={handleChange}
                      className="w-full px-5 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-200 transition-all"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-bold text-gray-700 mb-2">Last Name *</label>
                    <input
                      type="text"
                      name="lastName"
                      value={formData.lastName}
                      onChange={handleChange}
                      className="w-full px-5 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-200 transition-all"
                      required
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-bold text-gray-700 mb-2">Email *</label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      className="w-full px-5 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-200 transition-all"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-bold text-gray-700 mb-2">Phone *</label>
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      className="w-full px-5 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-200 transition-all"
                      required
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-2">Street Address *</label>
                  <input
                    type="text"
                    name="address"
                    value={formData.address}
                    onChange={handleChange}
                    className="w-full px-5 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-200 transition-all"
                    required
                  />
                </div>

                <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
                  <div>
                    <label className="block text-sm font-bold text-gray-700 mb-2">City</label>
                    <input
                      type="text"
                      name="city"
                      value={formData.city}
                      onChange={handleChange}
                      className="w-full px-5 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-200 transition-all"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-bold text-gray-700 mb-2">State</label>
                    <input
                      type="text"
                      name="state"
                      value={formData.state}
                      onChange={handleChange}
                      className="w-full px-5 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-200 transition-all"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-bold text-gray-700 mb-2">ZIP Code</label>
                    <input
                      type="text"
                      name="zipCode"
                      value={formData.zipCode}
                      onChange={handleChange}
                      className="w-full px-5 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-200 transition-all"
                    />
                  </div>
                </div>
              </div>

              <div className="mt-10 flex gap-4">
                <button
                  type="button"
                  onClick={() => setCurrentSection(2)}
                  disabled={!isSection1Complete}
                  className="flex-1 bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700 disabled:opacity-50 disabled:cursor-not-allowed text-white font-bold py-4 rounded-xl transition-all shadow-lg hover:shadow-xl"
                >
                  Next: Housing →
                </button>
              </div>
            </div>
          )}

          {/* Section 2: Housing Information */}
          {currentSection === 2 && (
            <div className="bg-white rounded-3xl shadow-2xl p-8 sm:p-10 animate-fadeIn">
              <div className="flex items-center gap-3 mb-8">
                <FaHome className="text-3xl text-emerald-600" />
                <h2 className="text-3xl font-black text-gray-900">Housing Information</h2>
              </div>

              <div className="space-y-6">
                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-3">Housing Type *</label>
                  <select
                    name="housing"
                    value={formData.housing}
                    onChange={handleChange}
                    className="w-full px-5 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-200 transition-all"
                    required
                  >
                    <option value="">Select housing type</option>
                    <option value="apartment">Apartment</option>
                    <option value="house-with-yard">House with yard</option>
                    <option value="farm">Farm</option>
                    <option value="other">Other</option>
                  </select>
                </div>

                <div className="bg-gradient-to-br from-emerald-50 to-teal-50 rounded-2xl p-6 border-2 border-emerald-200">
                  <label className="flex items-center cursor-pointer">
                    <input
                      type="checkbox"
                      name="landlordPermit"
                      checked={formData.landlordPermit}
                      onChange={handleChange}
                      className="w-5 h-5 text-emerald-600 rounded-lg focus:ring-2 focus:ring-emerald-500"
                    />
                    <span className="ml-3 text-sm font-bold text-gray-900">
                      Landlord allows pets (if applicable)
                    </span>
                  </label>
                </div>

                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-3">Outdoor Space *</label>
                  <select
                    name="outdoorSpace"
                    value={formData.outdoorSpace}
                    onChange={handleChange}
                    className="w-full px-5 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-200 transition-all"
                    required
                  >
                    <option value="">Select option</option>
                    <option value="fenced-yard">Fenced yard</option>
                    <option value="unfenced-yard">Unfenced yard</option>
                    <option value="no-yard">No yard</option>
                  </select>
                </div>
              </div>

              <div className="mt-10 flex gap-4">
                <button
                  type="button"
                  onClick={() => setCurrentSection(1)}
                  className="flex-1 border-2 border-gray-300 hover:border-gray-400 text-gray-900 font-bold py-4 rounded-xl transition-all"
                >
                  ← Back
                </button>
                <button
                  type="button"
                  onClick={() => setCurrentSection(3)}
                  disabled={!isSection2Complete}
                  className="flex-1 bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700 disabled:opacity-50 disabled:cursor-not-allowed text-white font-bold py-4 rounded-xl transition-all shadow-lg hover:shadow-xl"
                >
                  Next: Pet Info →
                </button>
              </div>
            </div>
          )}

          {/* Section 3: Pet Experience */}
          {currentSection === 3 && (
            <div className="bg-white rounded-3xl shadow-2xl p-8 sm:p-10 animate-fadeIn">
              <div className="flex items-center gap-3 mb-8">
                <FaPaw className="text-3xl text-emerald-600" />
                <h2 className="text-3xl font-black text-gray-900">Pet Experience</h2>
              </div>

              <div className="space-y-6">
                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-3">Have you owned pets before? *</label>
                  <select
                    name="petExperience"
                    value={formData.petExperience}
                    onChange={handleChange}
                    className="w-full px-5 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-200 transition-all"
                    required
                  >
                    <option value="">Select option</option>
                    <option value="first-time">First time pet owner</option>
                    <option value="some-experience">Some experience</option>
                    <option value="experienced">Experienced</option>
                    <option value="very-experienced">Very experienced</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-3">Do you have other pets currently?</label>
                  <input
                    type="text"
                    name="otherPets"
                    value={formData.otherPets}
                    onChange={handleChange}
                    placeholder="e.g., 1 dog, 2 cats"
                    className="w-full px-5 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-200 transition-all"
                  />
                </div>

                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-3">References (if any)</label>
                  <textarea
                    name="references"
                    value={formData.references}
                    onChange={handleChange}
                    placeholder="Previous veterinarians, pet owners, or shelters you've worked with"
                    rows={4}
                    className="w-full px-5 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-200 transition-all resize-none"
                  />
                </div>

                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-3">Do you have children at home? *</label>
                  <select
                    name="children"
                    value={formData.children}
                    onChange={handleChange}
                    className="w-full px-5 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-200 transition-all"
                    required
                  >
                    <option value="">Select option</option>
                    <option value="no-children">No children</option>
                    <option value="under-5">Yes, under 5 years old</option>
                    <option value="5-12">Yes, 5-12 years old</option>
                    <option value="13+">Yes, 13+ years old</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-3">Number of household members</label>
                  <input
                    type="number"
                    name="householdMembers"
                    value={formData.householdMembers}
                    onChange={handleChange}
                    min="1"
                    className="w-full px-5 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-200 transition-all"
                  />
                </div>
              </div>

              <div className="mt-10 flex gap-4">
                <button
                  type="button"
                  onClick={() => setCurrentSection(2)}
                  className="flex-1 border-2 border-gray-300 hover:border-gray-400 text-gray-900 font-bold py-4 rounded-xl transition-all"
                >
                  ← Back
                </button>
                <button
                  type="button"
                  onClick={() => setCurrentSection(4)}
                  disabled={!isSection3Complete}
                  className="flex-1 bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700 disabled:opacity-50 disabled:cursor-not-allowed text-white font-bold py-4 rounded-xl transition-all shadow-lg hover:shadow-xl"
                >
                  Next: Agreement →
                </button>
              </div>
            </div>
          )}

          {/* Section 4: Agreement */}
          {currentSection === 4 && (
            <div className="bg-white rounded-3xl shadow-2xl p-8 sm:p-10 animate-fadeIn">
              <div className="flex items-center gap-3 mb-8">
                <FaHeart className="text-3xl text-emerald-600" />
                <h2 className="text-3xl font-black text-gray-900">Agreement & Confirmation</h2>
              </div>

              <div className="bg-gradient-to-br from-yellow-50 to-orange-50 rounded-2xl p-6 border-2 border-yellow-200 mb-8">
                <p className="text-sm text-gray-700">
                  <span className="font-bold">Important:</span> By submitting this application, you confirm that all information provided is accurate and truthful. Our team will review your application and contact you within 2-3 business days.
                </p>
              </div>

              <div className="space-y-5 mb-8">
                <label className="flex items-start cursor-pointer p-4 rounded-xl hover:bg-gray-50 transition-colors">
                  <input
                    type="checkbox"
                    name="agreeHomeVisit"
                    checked={formData.agreeHomeVisit}
                    onChange={handleChange}
                    className="w-5 h-5 text-emerald-600 rounded-lg focus:ring-2 focus:ring-emerald-500 mt-1"
                    required
                  />
                  <span className="ml-3 text-sm text-gray-900">
                    <span className="font-bold">I agree to home visits</span> and follow-up care requirements to ensure the pet's well-being.
                  </span>
                </label>

                <label className="flex items-start cursor-pointer p-4 rounded-xl hover:bg-gray-50 transition-colors">
                  <input
                    type="checkbox"
                    name="agreeProperCare"
                    checked={formData.agreeProperCare}
                    onChange={handleChange}
                    className="w-5 h-5 text-emerald-600 rounded-lg focus:ring-2 focus:ring-emerald-500 mt-1"
                    required
                  />
                  <span className="ml-3 text-sm text-gray-900">
                    <span className="font-bold">I commit to providing proper care and treatment</span> of the adopted pet, including veterinary care, proper nutrition, and a safe environment.
                  </span>
                </label>
              </div>

              <div className="flex gap-4">
                <button
                  type="button"
                  onClick={() => setCurrentSection(3)}
                  className="flex-1 border-2 border-gray-300 hover:border-gray-400 text-gray-900 font-bold py-4 rounded-xl transition-all"
                >
                  ← Back
                </button>
                <button
                  type="submit"
                  disabled={!formData.agreeHomeVisit || !formData.agreeProperCare}
                  className="flex-1 bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700 disabled:opacity-50 disabled:cursor-not-allowed text-white font-bold py-4 rounded-xl transition-all shadow-lg hover:shadow-xl flex items-center justify-center gap-2 text-lg"
                >
                  <FaCheckCircle /> Submit Application
                </button>
              </div>
            </div>
          )}
        </form>
      </div>
    </div>
  );
}
