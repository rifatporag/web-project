"use client";

import Link from "next/link";
import { use, useMemo, useState } from "react";
import {
  FiArrowLeft,
  FiMapPin,
  FiPhone,
  FiMail,
  FiEdit2,
  FiShare2,
  FiUsers,
  FiHome,
  FiClock,
  FiCheckCircle,
  FiBarChart2,
  FiSearch,
  FiTag,
  FiXCircle,
} from "react-icons/fi";

const shelters = [
  { id: "S001", name: "Downtown Shelter", location: "123 Oak St, Downtown", city: "Downtown", region: "Urban", phone: "(555) 123-4567", email: "downtown@pawmatch.org", capacity: 120, current: 87, status: "Active", founded: "2015", staff: 12, hours: "9:00 AM - 6:00 PM", website: "www.downtown-shelter.org", description: "Leading urban animal shelter serving the downtown community." },
  { id: "S002", name: "Riverside Animal Center", location: "456 River Rd, Suburbs", city: "Suburbs", region: "Suburban", phone: "(555) 234-5678", email: "riverside@pawmatch.org", capacity: 200, current: 142, status: "Active", founded: "2010", staff: 18, hours: "8:00 AM - 7:00 PM", website: "www.riverside-center.org", description: "Spacious suburban facility with modern amenities and specialized care." },
  { id: "S003", name: "Green Valley Sanctuary", location: "789 Green Ln, Rural", city: "Rural", region: "Rural", phone: "(555) 345-6789", email: "greenvalley@pawmatch.org", capacity: 150, current: 98, status: "Active", founded: "2018", staff: 10, hours: "10:00 AM - 5:00 PM", website: "www.greenvalley-sanctuary.org", description: "Rural sanctuary focused on wildlife rehabilitation and conservation." },
  { id: "S004", name: "Uptown Rescue Center", location: "321 Main St, Uptown", city: "Uptown", region: "Urban", phone: "(555) 456-7890", email: "uptown@pawmatch.org", capacity: 100, current: 76, status: "Active", founded: "2016", staff: 8, hours: "9:00 AM - 5:00 PM", website: "www.uptown-rescue.org", description: "Specialized rescue center for dogs and cats in urban areas." },
  { id: "S005", name: "Coastal Wildlife Haven", location: "654 Beach Ave, Coast", city: "Coast", region: "Coastal", phone: "(555) 567-8901", email: "coastal@pawmatch.org", capacity: 180, current: 165, status: "Active", founded: "2012", staff: 15, hours: "8:00 AM - 8:00 PM", website: "www.coastal-haven.org", description: "Coastal facility with specialized care for marine and coastal wildlife." },
  { id: "S006", name: "Mountain Peak Shelter", location: "987 Peak Rd, Mountains", city: "Mountains", region: "Rural", phone: "(555) 678-9012", email: "mountain@pawmatch.org", capacity: 110, current: 45, status: "Active", founded: "2020", staff: 7, hours: "9:00 AM - 5:00 PM", website: "www.mountain-peak.org", description: "Mountain shelter dedicated to high-altitude animal welfare." },
];

const pets = [
  { id: "01458", name: "Speedy Gonzales", species: "Dog", breed: "Labrador", age: "2y", color: "Yellow", status: "Available", fee: "$95", image: "/Depth%207,%20Frame%200.png", shelter: "S001" },
  { id: "01459", name: "Bob", species: "Dog", breed: "Labrador", age: "4y", color: "Black", status: "Adopted", fee: "$50", image: "/Depth%207,%20Frame%200%20(1).png", shelter: "S001" },
  { id: "01460", name: "Fozzie", species: "Dog", breed: "Labrador", age: "1y", color: "Chocolate", status: "Pending", fee: "$50", image: "/Depth%207,%20Frame%200%20(2).png", shelter: "S002" },
  { id: "01461", name: "Pelico", species: "Cat", breed: "Siamese", age: "3y", color: "Seal Point", status: "Medical", fee: "$80", image: "/Depth%207,%20Frame%200%20(3).png", shelter: "S002" },
  { id: "01462", name: "Stuart", species: "Cat", breed: "Tabby", age: "6m", color: "Orange", status: "Available", fee: "$60", image: "/Depth%207,%20Frame%200.png", shelter: "S003" },
  { id: "01463", name: "Madison", species: "Dog", breed: "Beagle", age: "3y", color: "Tricolor", status: "Pending", fee: "$70", image: "/Depth%207,%20Frame%200%20(1).png", shelter: "S001" },
  { id: "01464", name: "Lilly", species: "Rabbit", breed: "Holland Lop", age: "8m", color: "White", status: "Available", fee: "$35", image: "/Depth%207,%20Frame%200%20(2).png", shelter: "S004" },
  { id: "01465", name: "Bethany", species: "Dog", breed: "Shepherd", age: "5y", color: "Brown", status: "Adopted", fee: "$50", image: "/Depth%207,%20Frame%200%20(3).png", shelter: "S003" },
];

const regionColors: Record<string, string> = {
  Urban: "from-blue-100 to-blue-50 text-blue-700 border border-blue-200",
  Suburban: "from-purple-100 to-purple-50 text-purple-700 border border-purple-200",
  Rural: "from-amber-100 to-amber-50 text-amber-700 border border-amber-200",
  Coastal: "from-cyan-100 to-cyan-50 text-cyan-700 border border-cyan-200",
};

const services = ["Adoptions", "Medical Care", "Behavioral Training", "Spay/Neuter", "Vaccinations", "Emergency Care"];
const staffRoles = ["Director", "Veterinarian", "Care Coordinators", "Adoption Specialists", "Volunteers"];

export default function ShelterDetailsPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const shelter = useMemo(() => shelters.find((s) => s.id === id) ?? shelters[0], [id]);
  const shelterPets = useMemo(() => pets.filter((p) => p.shelter === shelter.id), [shelter.id]);

  const [query, setQuery] = useState("");
  const [status, setStatus] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<"overview" | "pets">("overview");
  const activeStatus = status ?? "All";

  const handleStatusClick = (s: string) => {
    if (s === "All") {
      setStatus(null);
      return;
    }
    setStatus((prev) => (prev === s ? null : s));
  };

  const filteredPets = useMemo(() => {
    return shelterPets.filter((pet) => {
      const matchesQuery = `${pet.name} ${pet.species} ${pet.breed}`.toLowerCase().includes(query.toLowerCase());
      const matchesStatus = status ? pet.status === status : true;
      return matchesQuery && matchesStatus;
    });
  }, [shelterPets, query, status]);

  const occupancyPercent = Math.round((shelter.current / shelter.capacity) * 100);

  const stats = [
    { label: "Total Staff", value: shelter.staff, icon: <FiUsers /> },
    { label: "Capacity", value: shelter.capacity, icon: <FiHome /> },
    { label: "Current Animals", value: shelter.current, icon: "🐾" },
    { label: "Founded", value: shelter.founded, icon: <FiCheckCircle /> },
  ];

  const recentAnimals = [
    { name: "Buddy", species: "Dog", status: "Available" },
    { name: "Whiskers", species: "Cat", status: "Pending" },
    { name: "Max", species: "Dog", status: "Available" },
    { name: "Luna", species: "Cat", status: "Medical" },
  ];

  return (
    <div className="relative px-4 sm:px-6 lg:px-10 py-8">
      <div className="w-full max-w-[calc(100vw-2rem)] xl:max-w-[calc(100vw-18rem)] 2xl:max-w-6xl mx-auto space-y-6">
        {/* Header Actions */}
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-3 flex-wrap">
            <Link
              href="/admin/shelters"
              className="inline-flex items-center gap-2 px-3 py-2 rounded-xl border border-[#dfe9e2] text-sm font-semibold text-[#0f3526] hover:border-[#0f5132] bg-white/80 shadow-sm"
            >
              <FiArrowLeft /> Back to shelters
            </Link>
            <span className={`inline-flex px-3 py-1.5 rounded-full text-xs font-bold shadow-sm bg-gradient-to-br ${regionColors[shelter.region]}`}>{shelter.region}</span>
            <span className="px-3 py-1.5 rounded-full text-xs font-semibold text-emerald-700 bg-emerald-50 border border-emerald-100">ID #{shelter.id}</span>
          </div>
          <div className="flex items-center gap-2">
            <button className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-white/80 border border-[#dfe9e2] text-sm font-semibold text-[#0f3526] hover:border-[#0f5132] shadow-sm">
              <FiShare2 /> Share
            </button>
            <button className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-gradient-to-r from-[#16a34a] via-[#0ea5e9] to-[#22c55e] text-white text-sm font-semibold shadow-[0_10px_30px_-12px_rgba(16,185,129,0.75)] border border-emerald-200/60">
              <FiEdit2 /> Edit Shelter
            </button>
          </div>
        </div>

        {/* Main Content Grid */}
        <section className="grid grid-cols-1 lg:grid-cols-3 gap-4">
          {/* Shelter Overview */}
          <div className="lg:col-span-2 relative overflow-hidden rounded-3xl bg-white/85 border border-white/70 shadow-xl shadow-emerald-100/60 p-5">
            <div className="absolute inset-0 bg-gradient-to-br from-[#e0f8ef]/80 via-[#d7f3ff]/60 to-white/70" />
            <div className="relative space-y-5">
              <div>
                <div className="flex items-center gap-3 mb-2">
                  <div className="h-16 w-16 rounded-2xl bg-gradient-to-br from-emerald-100 to-sky-100 border border-white/70 shadow-inner flex items-center justify-center text-2xl">🏢</div>
                  <div>
                    <h1 className="text-3xl font-black text-[#0f3526]">{shelter.name}</h1>
                    <p className="text-sm text-gray-600 flex items-center gap-1 mt-1">
                      <FiMapPin className="h-4 w-4" /> {shelter.location}
                    </p>
                  </div>
                </div>
                <p className="text-sm text-gray-700 mt-3">{shelter.description}</p>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {stats.map((stat) => (
                  <div key={stat.label} className="rounded-2xl bg-white/80 border border-[#e5ece7] px-3 py-3 shadow-sm">
                    <p className="text-xs text-gray-500 font-semibold uppercase tracking-wide flex items-center gap-1">{typeof stat.icon === "string" ? stat.icon : stat.icon}</p>
                    <p className="text-sm font-semibold text-[#0f3526]">{stat.value}</p>
                  </div>
                ))}
              </div>

              {/* Contact Info */}
              <div className="rounded-2xl bg-white/80 border border-[#e5ece7] p-4 space-y-3">
                <h3 className="text-sm font-bold text-[#0f3526] uppercase tracking-wide">Contact Information</h3>
                <div className="space-y-2 text-sm">
                  <div className="flex items-center gap-3 text-gray-700">
                    <FiPhone className="h-4 w-4 text-emerald-600" /> {shelter.phone}
                  </div>
                  <div className="flex items-center gap-3 text-gray-700">
                    <FiMail className="h-4 w-4 text-emerald-600" /> {shelter.email}
                  </div>
                  <div className="flex items-center gap-3 text-gray-700">
                    <FiClock className="h-4 w-4 text-emerald-600" /> {shelter.hours}
                  </div>
                </div>
              </div>

              {/* Services */}
              <div className="rounded-2xl bg-white/80 border border-[#e5ece7] p-4 space-y-3">
                <h3 className="text-sm font-bold text-[#0f3526] uppercase tracking-wide">Services Offered</h3>
                <div className="grid grid-cols-2 gap-2">
                  {services.map((service) => (
                    <div key={service} className="flex items-center gap-2 px-3 py-2 rounded-lg bg-emerald-50 border border-emerald-100">
                      <FiCheckCircle className="h-4 w-4 text-emerald-600" />
                      <span className="text-xs font-semibold text-emerald-700">{service}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Capacity & Stats Sidebar */}
          <div className="relative rounded-3xl bg-white/85 border border-white/70 shadow-xl shadow-emerald-100/60 p-5 overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br from-[#e0f8ef]/70 via-[#f0fdf4]/70 to-white/60" />
            <div className="relative space-y-4">
              <div>
                <h3 className="text-lg font-bold text-[#0f3526] mb-3">Occupancy Status</h3>
                <div className="relative h-40 w-full">
                  <svg viewBox="0 0 36 36" className="h-full w-full">
                    <circle cx="18" cy="18" r="16" fill="none" stroke="#e5e7eb" strokeWidth="3" />
                    <circle cx="18" cy="18" r="16" fill="none" stroke="#22c55e" strokeWidth="3" strokeDasharray={`${occupancyPercent} 100`} strokeLinecap="round" />
                  </svg>
                  <div className="absolute inset-0 flex flex-col items-center justify-center">
                    <p className="text-3xl font-black text-[#0f3526]">{occupancyPercent}%</p>
                    <p className="text-xs text-gray-600">Occupancy</p>
                  </div>
                </div>
                <div className="mt-4 space-y-2 text-sm">
                  <div className="flex items-center justify-between text-gray-700">
                    <span>Current:</span>
                    <span className="font-bold text-[#0f3526]">{shelter.current}</span>
                  </div>
                  <div className="flex items-center justify-between text-gray-700">
                    <span>Capacity:</span>
                    <span className="font-bold text-[#0f3526]">{shelter.capacity}</span>
                  </div>
                  <div className="flex items-center justify-between text-gray-700">
                    <span>Available:</span>
                    <span className="font-bold text-emerald-700">{shelter.capacity - shelter.current}</span>
                  </div>
                </div>
              </div>

              {/* Quick Stats */}
              <div className="rounded-2xl bg-white/80 border border-[#e5ece7] p-3 space-y-3">
                <h4 className="text-sm font-bold text-gray-800 uppercase tracking-wide">Quick Stats</h4>
                <div className="space-y-2 text-xs">
                  <div className="flex items-center justify-between">
                    <span className="text-gray-600">Staff Members:</span>
                    <span className="font-semibold text-[#0f3526]">{shelter.staff}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-gray-600">Est. Avg. Stay:</span>
                    <span className="font-semibold text-[#0f3526]">21 days</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-gray-600">Adoption Rate:</span>
                    <span className="font-semibold text-emerald-700">87%</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Tab Section */}
        <div className="rounded-3xl bg-white/85 border border-white/70 shadow-xl shadow-emerald-100/60 p-5 relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-[#e0f8ef]/70 via-white to-[#dff4ea]/70" />
          <div className="relative space-y-4">
            {/* Tab Navigation */}
            <div className="flex items-center gap-2 border-b border-emerald-200 pb-4">
              <button
                onClick={() => setActiveTab("overview")}
                className={`px-4 py-2 text-sm font-semibold rounded-t-xl transition-all ${
                  activeTab === "overview"
                    ? "bg-gradient-to-r from-emerald-50 to-sky-50 text-[#0f5132] border-b-2 border-emerald-600 shadow-sm"
                    : "text-gray-600 hover:text-gray-800 hover:bg-emerald-50/50"
                }`}
              >
                Overview
              </button>
              <button
                onClick={() => setActiveTab("pets")}
                className={`px-4 py-2 text-sm font-semibold rounded-t-xl transition-all ${
                  activeTab === "pets"
                    ? "bg-gradient-to-r from-emerald-50 to-sky-50 text-[#0f5132] border-b-2 border-emerald-600 shadow-sm"
                    : "text-gray-600 hover:text-gray-800 hover:bg-emerald-50/50"
                }`}
              >
                Pets
              </button>
            </div>

            {/* Overview Tab */}
            {activeTab === "overview" && (
              <div className="space-y-4">
                {/* Recent Animals */}
                <div className="rounded-3xl bg-white/85 border border-white/70 shadow-xl shadow-emerald-100/60 p-5 relative overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-br from-[#e0f8ef]/70 via-white to-[#dff4ea]/70" />
                  <div className="relative space-y-4">
                    <div className="flex items-center justify-between">
                      <h3 className="text-lg font-bold text-[#0f3526]">Recent Animals</h3>
                      <span className="text-xs text-emerald-700 font-semibold bg-emerald-50/90 px-3 py-1 rounded-full border border-emerald-100">Updated</span>
                    </div>
                    <div className="space-y-2">
                      {recentAnimals.map((animal) => (
                        <div key={animal.name} className="flex items-center justify-between rounded-2xl border border-[#e5ece7] bg-white/80 px-4 py-3 shadow-sm">
                          <div>
                            <p className="text-sm font-semibold text-[#0f3526]">{animal.name}</p>
                            <p className="text-xs text-gray-500">{animal.species}</p>
                          </div>
                          <span className={`px-2.5 py-1 rounded-full text-xs font-bold ${animal.status === "Available" ? "bg-emerald-50 text-emerald-700 border border-emerald-100" : animal.status === "Pending" ? "bg-amber-50 text-amber-700 border border-amber-100" : "bg-rose-50 text-rose-700 border border-rose-100"}`}>
                            {animal.status}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Staff & Operations */}
                <div className="rounded-3xl bg-white/85 border border-white/70 shadow-xl shadow-emerald-100/60 p-5 relative overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-br from-[#e0f8ef]/70 via-white to-[#dff4ea]/70" />
                  <div className="relative space-y-4">
                    <div className="flex items-center justify-between">
                      <h3 className="text-lg font-bold text-[#0f3526]">Operations</h3>
                      <span className="text-xs text-emerald-700 font-semibold bg-emerald-50/90 px-3 py-1 rounded-full border border-emerald-100">Active</span>
                    </div>
                    <div className="space-y-3">
                      <div>
                        <p className="text-xs text-gray-500 font-semibold uppercase tracking-wide mb-2">Operating Hours</p>
                        <p className="text-sm font-semibold text-[#0f3526] flex items-center gap-2">
                          <FiClock className="h-4 w-4 text-emerald-600" /> {shelter.hours}
                        </p>
                      </div>
                      <div>
                        <p className="text-xs text-gray-500 font-semibold uppercase tracking-wide mb-2">Website</p>
                        <p className="text-sm font-semibold text-emerald-600 hover:text-emerald-700 cursor-pointer">{shelter.website}</p>
                      </div>
                      <div>
                        <p className="text-xs text-gray-500 font-semibold uppercase tracking-wide mb-2">Staff Roles</p>
                        <div className="flex flex-wrap gap-2">
                          {staffRoles.map((role) => (
                            <span key={role} className="px-2.5 py-1 rounded-lg bg-blue-50 text-blue-700 border border-blue-100 text-xs font-semibold">
                              {role}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Pets Tab */}
            {activeTab === "pets" && (
              <div className="space-y-4">
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
                  <div className="relative w-full sm:w-72">
                    <FiSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" />
                    <input
                      value={query}
                      onChange={(e) => setQuery(e.target.value)}
                      placeholder="Search name, breed, or species"
                      className="w-full rounded-xl border border-[#e5ece7] bg-white/90 px-9 py-2 text-sm text-gray-800 placeholder:text-gray-500 shadow-sm focus:outline-none focus:ring-2 focus:ring-emerald-200 focus:border-emerald-300"
                    />
                  </div>
                  <div className="flex items-center gap-2 flex-wrap">
                    {["All", "Available", "Pending", "Adopted", "Medical"].map((s) => (
                      <button
                        key={s}
                        onClick={() => handleStatusClick(s)}
                        className={`px-3 py-2 rounded-xl text-sm font-semibold border transition shadow-sm ${
                          activeStatus === s
                            ? "bg-gradient-to-r from-[#d7f7eb] via-[#cff1ff] to-[#e6fbff] text-[#0f5132] border-emerald-200"
                            : "bg-white/80 text-[#0f3526] border-[#e5ece7] hover:border-emerald-200"
                        }`}
                      >
                        {s}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="relative overflow-x-auto rounded-2xl border border-[#e5ece7] bg-white/80 backdrop-blur">
                  <table className="min-w-full text-sm">
                    <thead className="text-gray-700 bg-white/90">
                      <tr>
                        <th className="text-left px-4 py-3 font-semibold text-[#0f3526]">Name</th>
                        <th className="text-left px-4 py-3 font-semibold text-[#0f3526]">Species</th>
                        <th className="text-left px-4 py-3 font-semibold text-[#0f3526]">Breed</th>
                        <th className="text-left px-4 py-3 font-semibold text-[#0f3526]">Age</th>
                        <th className="text-left px-4 py-3 font-semibold text-[#0f3526]">Color</th>
                        <th className="text-left px-4 py-3 font-semibold text-[#0f3526]">Status</th>
                        <th className="text-left px-4 py-3 font-semibold text-[#0f3526]">Fee</th>
                        <th className="text-left px-4 py-3 font-semibold text-[#0f3526]">Action</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#edf3ef]">
                      {filteredPets.length > 0 ? (
                        filteredPets.map((pet) => (
                          <tr key={pet.id} className="hover:bg-emerald-50/50 transition-colors">
                            <td className="px-4 py-3 font-semibold text-[#0f3526]">{pet.name}</td>
                            <td className="px-4 py-3 text-gray-700">{pet.species}</td>
                            <td className="px-4 py-3 text-gray-700">{pet.breed}</td>
                            <td className="px-4 py-3 text-gray-700">{pet.age}</td>
                            <td className="px-4 py-3 text-gray-700">{pet.color}</td>
                            <td className="px-4 py-3">
                              <span
                                className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-semibold ${
                                  pet.status === "Available"
                                    ? "bg-emerald-50 text-emerald-700 border border-emerald-100"
                                    : pet.status === "Pending"
                                      ? "bg-amber-50 text-amber-700 border border-amber-100"
                                      : pet.status === "Adopted"
                                        ? "bg-sky-50 text-sky-700 border border-sky-100"
                                        : "bg-rose-50 text-rose-700 border border-rose-100"
                                }`}
                              >
                                {pet.status === "Available" && <FiCheckCircle className="h-3 w-3" />}
                                {pet.status === "Pending" && <FiClock className="h-3 w-3" />}
                                {pet.status === "Adopted" && <FiTag className="h-3 w-3" />}
                                {pet.status === "Medical" && <FiXCircle className="h-3 w-3" />}
                                {pet.status}
                              </span>
                            </td>
                            <td className="px-4 py-3 font-semibold text-[#0f3526]">{pet.fee}</td>
                            <td className="px-4 py-3">
                              <Link
                                href={`/admin/pets/${pet.id}`}
                                className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-emerald-50 text-emerald-700 border border-emerald-100 text-xs font-semibold hover:bg-emerald-100 transition"
                              >
                                View
                              </Link>
                            </td>
                          </tr>
                        ))
                      ) : (
                        <tr>
                          <td colSpan={8} className="px-4 py-6 text-center text-sm text-gray-600">
                            No animals match your search.
                          </td>
                        </tr>
                      )}
                    </tbody>
                  </table>
                </div>
              </div>
            )}
          </div>
        </div>      </div>
    </div>
  );
}