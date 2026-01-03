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
    { id: 1, name: 'Personal details', icon: FaUser },
    { id: 2, name: 'Housing', icon: FaHome },
    { id: 3, name: 'Pet experience', icon: FaPaw },
    { id: 4, name: 'Agreement', icon: FaHeart },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-white to-teal-50">
 

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
   
        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Accordion Section 1 */}
          <div className="bg-white border border-emerald-100 shadow-sm rounded-2xl">
            <button
              type="button"
              onClick={() => setCurrentSection(1)}
              className="w-full flex items-center justify-between px-5 py-4 text-left rounded-2xl hover:bg-emerald-50"
            >
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-emerald-50 text-emerald-700 border border-emerald-100">
                  <FaUser />
                </span>
                <div>
                  <p className="font-semibold text-gray-900">Personal information</p>
                  <p className="text-xs text-gray-500">How we can reach you</p>
                </div>
              </div>
              <span className="text-sm text-emerald-700 font-semibold">Step 1</span>
            </button>

            {currentSection === 1 && (
              <div className="border-t border-emerald-50 px-5 sm:px-6 pb-6 pt-4 space-y-5">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-1">First name *</label>
                    <input
                      type="text"
                      name="firstName"
                      value={formData.firstName}
                      onChange={handleChange}
                      className="w-full rounded-xl border border-gray-200 px-4 py-3 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-200 transition-all"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-1">Last name *</label>
                    <input
                      type="text"
                      name="lastName"
                      value={formData.lastName}
                      onChange={handleChange}
                      className="w-full rounded-xl border border-gray-200 px-4 py-3 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-200 transition-all"
                      required
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-1">Email *</label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      className="w-full rounded-xl border border-gray-200 px-4 py-3 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-200 transition-all"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-1">Phone *</label>
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      className="w-full rounded-xl border border-gray-200 px-4 py-3 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-200 transition-all"
                      required
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-1">Street address *</label>
                  <input
                    type="text"
                    name="address"
                    value={formData.address}
                    onChange={handleChange}
                    className="w-full rounded-xl border border-gray-200 px-4 py-3 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-200 transition-all"
                    required
                  />
                </div>

                <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-1">City</label>
                    <input
                      type="text"
                      name="city"
                      value={formData.city}
                      onChange={handleChange}
                      className="w-full rounded-xl border border-gray-200 px-4 py-3 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-200 transition-all"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-1">State</label>
                    <input
                      type="text"
                      name="state"
                      value={formData.state}
                      onChange={handleChange}
                      className="w-full rounded-xl border border-gray-200 px-4 py-3 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-200 transition-all"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-1">ZIP code</label>
                    <input
                      type="text"
                      name="zipCode"
                      value={formData.zipCode}
                      onChange={handleChange}
                      className="w-full rounded-xl border border-gray-200 px-4 py-3 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-200 transition-all"
                    />
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row gap-3 pt-2">
                  <button
                    type="button"
                    onClick={() => setCurrentSection(2)}
                    disabled={!isSection1Complete}
                    className="inline-flex justify-center items-center gap-2 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-500 px-5 py-3 font-semibold text-white transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    Next: Housing →
                  </button>
                  <p className="text-xs text-gray-500">You can always edit later.</p>
                </div>
              </div>
            )}
          </div>

          {/* Accordion Section 2 */}
          <div className="bg-white border border-emerald-100 shadow-sm rounded-2xl">
            <button
              type="button"
              onClick={() => setCurrentSection(2)}
              className="w-full flex items-center justify-between px-5 py-4 text-left rounded-2xl hover:bg-emerald-50"
            >
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-emerald-50 text-emerald-700 border border-emerald-100">
                  <FaHome />
                </span>
                <div>
                  <p className="font-semibold text-gray-900">Housing</p>
                  <p className="text-xs text-gray-500">Where the pet will live</p>
                </div>
              </div>
              <span className="text-sm text-emerald-700 font-semibold">Step 2</span>
            </button>

            {currentSection === 2 && (
              <div className="border-t border-emerald-50 px-5 sm:px-6 pb-6 pt-4 space-y-5">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-1">Housing type *</label>
                  <select
                    name="housing"
                    value={formData.housing}
                    onChange={handleChange}
                    className="w-full rounded-xl border border-gray-200 px-4 py-3 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-200 transition-all"
                    required
                  >
                    <option value="">Select housing type</option>
                    <option value="apartment">Apartment</option>
                    <option value="house-with-yard">House with yard</option>
                    <option value="farm">Farm</option>
                    <option value="other">Other</option>
                  </select>
                </div>

                <div className="rounded-xl border border-emerald-100 bg-emerald-50 px-4 py-3">
                  <label className="flex items-start gap-3 cursor-pointer">
                    <input
                      type="checkbox"
                      name="landlordPermit"
                      checked={formData.landlordPermit}
                      onChange={handleChange}
                      className="mt-1 h-5 w-5 rounded-md border-gray-300 text-emerald-600 focus:ring-emerald-500"
                    />
                    <span className="text-sm text-gray-800 font-semibold">Landlord/HOA allows pets</span>
                  </label>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-1">Outdoor space *</label>
                  <select
                    name="outdoorSpace"
                    value={formData.outdoorSpace}
                    onChange={handleChange}
                    className="w-full rounded-xl border border-gray-200 px-4 py-3 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-200 transition-all"
                    required
                  >
                    <option value="">Select option</option>
                    <option value="fenced-yard">Fenced yard</option>
                    <option value="unfenced-yard">Unfenced yard</option>
                    <option value="no-yard">No yard</option>
                  </select>
                </div>

                <div className="flex flex-col sm:flex-row gap-3 pt-2">
                  <button
                    type="button"
                    onClick={() => setCurrentSection(1)}
                    className="inline-flex justify-center items-center gap-2 rounded-xl border border-gray-200 px-5 py-3 font-semibold text-gray-700 hover:border-emerald-300"
                  >
                    ← Back
                  </button>
                  <button
                    type="button"
                    onClick={() => setCurrentSection(3)}
                    disabled={!isSection2Complete}
                    className="inline-flex justify-center items-center gap-2 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-500 px-5 py-3 font-semibold text-white transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    Next: Pet experience →
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Accordion Section 3 */}
          <div className="bg-white border border-emerald-100 shadow-sm rounded-2xl">
            <button
              type="button"
              onClick={() => setCurrentSection(3)}
              className="w-full flex items-center justify-between px-5 py-4 text-left rounded-2xl hover:bg-emerald-50"
            >
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-emerald-50 text-emerald-700 border border-emerald-100">
                  <FaPaw />
                </span>
                <div>
                  <p className="font-semibold text-gray-900">Pet experience</p>
                  <p className="text-xs text-gray-500">Your household & comfort</p>
                </div>
              </div>
              <span className="text-sm text-emerald-700 font-semibold">Step 3</span>
            </button>

            {currentSection === 3 && (
              <div className="border-t border-emerald-50 px-5 sm:px-6 pb-6 pt-4 space-y-5">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-1">Have you owned pets before? *</label>
                  <select
                    name="petExperience"
                    value={formData.petExperience}
                    onChange={handleChange}
                    className="w-full rounded-xl border border-gray-200 px-4 py-3 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-200 transition-all"
                    required
                  >
                    <option value="">Select option</option>
                    <option value="first-time">First time pet owner</option>
                    <option value="some-experience">Some experience</option>
                    <option value="experienced">Experienced</option>
                    <option value="very-experienced">Very experienced</option>
                  </select>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-1">Other pets at home</label>
                    <input
                      type="text"
                      name="otherPets"
                      value={formData.otherPets}
                      onChange={handleChange}
                      placeholder="e.g., 1 dog, 2 cats"
                      className="w-full rounded-xl border border-gray-200 px-4 py-3 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-200 transition-all"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-1">Do you have children at home? *</label>
                    <select
                      name="children"
                      value={formData.children}
                      onChange={handleChange}
                      className="w-full rounded-xl border border-gray-200 px-4 py-3 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-200 transition-all"
                      required
                    >
                      <option value="">Select option</option>
                      <option value="no-children">No children</option>
                      <option value="under-5">Yes, under 5 years old</option>
                      <option value="5-12">Yes, 5-12 years old</option>
                      <option value="13+">Yes, 13+ years old</option>
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-1">Number of household members</label>
                    <input
                      type="number"
                      name="householdMembers"
                      value={formData.householdMembers}
                      onChange={handleChange}
                      min="1"
                      className="w-full rounded-xl border border-gray-200 px-4 py-3 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-200 transition-all"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-1">References (optional)</label>
                    <textarea
                      name="references"
                      value={formData.references}
                      onChange={handleChange}
                      rows={4}
                      placeholder="Previous vets, shelters, or adopters"
                      className="w-full rounded-xl border border-gray-200 px-4 py-3 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-200 transition-all resize-none"
                    />
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row gap-3 pt-2">
                  <button
                    type="button"
                    onClick={() => setCurrentSection(2)}
                    className="inline-flex justify-center items-center gap-2 rounded-xl border border-gray-200 px-5 py-3 font-semibold text-gray-700 hover:border-emerald-300"
                  >
                    ← Back
                  </button>
                  <button
                    type="button"
                    onClick={() => setCurrentSection(4)}
                    disabled={!isSection3Complete}
                    className="inline-flex justify-center items-center gap-2 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-500 px-5 py-3 font-semibold text-white transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    Next: Agreement →
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Accordion Section 4 */}
          <div className="bg-white border border-emerald-100 shadow-sm rounded-2xl">
            <button
              type="button"
              onClick={() => setCurrentSection(4)}
              className="w-full flex items-center justify-between px-5 py-4 text-left rounded-2xl hover:bg-emerald-50"
            >
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-emerald-50 text-emerald-700 border border-emerald-100">
                  <FaHeart />
                </span>
                <div>
                  <p className="font-semibold text-gray-900">Agreement & confirmation</p>
                  <p className="text-xs text-gray-500">Final commitments</p>
                </div>
              </div>
              <span className="text-sm text-emerald-700 font-semibold">Step 4</span>
            </button>

            {currentSection === 4 && (
              <div className="border-t border-emerald-50 px-5 sm:px-6 pb-6 pt-4 space-y-5">
                <div className="rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-900">
                  <p className="font-semibold">Quick note</p>
                  <p className="text-amber-800">We review applications within 2-3 business days and follow up with next steps.</p>
                </div>

                <div className="space-y-4">
                  <label className="flex items-start gap-3 rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 hover:border-emerald-300">
                    <input
                      type="checkbox"
                      name="agreeHomeVisit"
                      checked={formData.agreeHomeVisit}
                      onChange={handleChange}
                      className="mt-1 h-5 w-5 rounded-md border-gray-300 text-emerald-600 focus:ring-emerald-500"
                      required
                    />
                    <span className="text-sm text-gray-800">
                      <span className="font-semibold">I agree to home visits</span> and follow-up care requirements to ensure the pet's well-being.
                    </span>
                  </label>

                  <label className="flex items-start gap-3 rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 hover:border-emerald-300">
                    <input
                      type="checkbox"
                      name="agreeProperCare"
                      checked={formData.agreeProperCare}
                      onChange={handleChange}
                      className="mt-1 h-5 w-5 rounded-md border-gray-300 text-emerald-600 focus:ring-emerald-500"
                      required
                    />
                    <span className="text-sm text-gray-800">
                      <span className="font-semibold">I commit to providing proper care</span> including vet care, nutrition, and safety.
                    </span>
                  </label>
                </div>

                <div className="flex flex-col sm:flex-row gap-3 pt-2">
                  <button
                    type="button"
                    onClick={() => setCurrentSection(3)}
                    className="inline-flex justify-center items-center gap-2 rounded-xl border border-gray-200 px-5 py-3 font-semibold text-gray-700 hover:border-emerald-300"
                  >
                    ← Back
                  </button>
                  <button
                    type="submit"
                    disabled={!formData.agreeHomeVisit || !formData.agreeProperCare}
                    className="inline-flex justify-center items-center gap-2 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-500 px-5 py-3 font-semibold text-white transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    <FaCheckCircle /> Submit application
                  </button>
                </div>
              </div>
            )}
          </div>
        </form>
      </div>
    </div>
  );
}
