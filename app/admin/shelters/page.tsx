"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { FiSearch, FiFilter, FiMapPin, FiPhone, FiMail, FiUsers, FiX, FiSliders, FiRefreshCw, FiChevronRight, FiCheckCircle, FiClock, FiTag, FiXCircle } from "react-icons/fi";

const shelters = [
  { id: "S001", name: "Downtown Shelter", location: "123 Oak St, Downtown", city: "Downtown", region: "Urban", phone: "(555) 123-4567", email: "downtown@pawmatch.org", capacity: 120, current: 87, status: "Active", founded: "2015" },
  { id: "S002", name: "Riverside Animal Center", location: "456 River Rd, Suburbs", city: "Suburbs", region: "Suburban", phone: "(555) 234-5678", email: "riverside@pawmatch.org", capacity: 200, current: 142, status: "Active", founded: "2010" },
  { id: "S003", name: "Green Valley Sanctuary", location: "789 Green Ln, Rural", city: "Rural", region: "Rural", phone: "(555) 345-6789", email: "greenvalley@pawmatch.org", capacity: 150, current: 98, status: "Active", founded: "2018" },
  { id: "S004", name: "Uptown Rescue Center", location: "321 Main St, Uptown", city: "Uptown", region: "Urban", phone: "(555) 456-7890", email: "uptown@pawmatch.org", capacity: 100, current: 76, status: "Active", founded: "2016" },
  { id: "S005", name: "Coastal Wildlife Haven", location: "654 Beach Ave, Coast", city: "Coast", region: "Coastal", phone: "(555) 567-8901", email: "coastal@pawmatch.org", capacity: 180, current: 165, status: "Active", founded: "2012" },
  { id: "S006", name: "Mountain Peak Shelter", location: "987 Peak Rd, Mountains", city: "Mountains", region: "Rural", phone: "(555) 678-9012", email: "mountain@pawmatch.org", capacity: 110, current: 45, status: "Active", founded: "2020" },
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

const statusStyles: Record<string, string> = {
  Active: "bg-emerald-50 text-emerald-700 border border-emerald-100",
  Inactive: "bg-gray-50 text-gray-700 border border-gray-100",
};

const regionColors: Record<string, string> = {
  Urban: "from-blue-50 via-blue-50 to-blue-50 border border-blue-100 text-blue-700",
  Suburban: "from-purple-50 via-purple-50 to-purple-50 border border-purple-100 text-purple-700",
  Rural: "from-amber-50 via-amber-50 to-amber-50 border border-amber-100 text-amber-700",
  Coastal: "from-cyan-50 via-cyan-50 to-cyan-50 border border-cyan-100 text-cyan-700",
};

export default function SheltersPage() {
  const [query, setQuery] = useState("");
  const [region, setRegion] = useState<string | null>(null);
  const [filterOpen, setFilterOpen] = useState(false);
  const [activeTab, setActiveTab] = useState<"overview" | "pets">("overview");
  const [petQuery, setPetQuery] = useState("");
  const [petStatus, setPetStatus] = useState<string | null>(null);

  const uniqueRegions = Array.from(new Set(shelters.map((s) => s.region))).sort();

  const filtered = useMemo(() => {
    return shelters.filter((shelter) => {
      const matchesQuery = `${shelter.name} ${shelter.location} ${shelter.city}`.toLowerCase().includes(query.toLowerCase());
      const matchesRegion = region ? shelter.region === region : true;
      return matchesQuery && matchesRegion;
    });
  }, [query, region]);

  const filteredPets = useMemo(() => {
    return pets.filter((pet) => {
      const matchesQuery = `${pet.name} ${pet.species} ${pet.breed}`.toLowerCase().includes(petQuery.toLowerCase());
      const matchesStatus = petStatus ? pet.status === petStatus : true;
      return matchesQuery && matchesStatus;
    });
  }, [petQuery, petStatus]);

  const handlePetStatusClick = (s: string) => {
    if (s === "All") {
      setPetStatus(null);
      return;
    }
    setPetStatus((prev) => (prev === s ? null : s));
  };

  const petActiveStatus = petStatus ?? "All";

  const totalCapacity = shelters.reduce((sum, s) => sum + s.capacity, 0);
  const totalCurrent = shelters.reduce((sum, s) => sum + s.current, 0);
  const occupancyRate = Math.round((totalCurrent / totalCapacity) * 100);

  return (
    <div className="relative min-h-screen bg-gradient-to-br from-[#e7f6ef] via-[#dff4ea] to-[#d1eadf] text-gray-900">
      <div className="pointer-events-none absolute -top-32 -right-10 h-80 w-80 rounded-full bg-gradient-to-br from-[#22c55e]/22 via-[#0ea5e9]/18 to-transparent blur-3xl" />
      <div className="pointer-events-none absolute top-10 -left-16 h-72 w-72 rounded-full bg-gradient-to-br from-[#6ee7b7]/22 via-[#a5f3fc]/22 to-transparent blur-3xl" />

      <div className="relative px-4 sm:px-6 lg:px-10 py-8">
        <div className="w-full max-w-[calc(100vw-2rem)] xl:max-w-[calc(100vw-18rem)] 2xl:max-w-6xl mx-auto space-y-6">
          <header className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-xs uppercase tracking-[0.2em] text-emerald-700 font-semibold">Network</p>
              <h1 className="text-3xl font-black text-[#0f3526]">Shelters</h1>
              <p className="text-sm text-gray-600 mt-1">Manage adoption shelters and facilities.</p>
            </div>
            <div className="flex items-center gap-2 flex-wrap">
              <button onClick={() => setFilterOpen(true)} className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-white/80 border border-[#dfe9e2] text-sm font-semibold text-[#0f3526] hover:border-[#0f5132] shadow-sm">
                <FiFilter /> Filters
              </button>
              <button className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-gradient-to-r from-[#16a34a] via-[#0ea5e9] to-[#22c55e] text-white text-sm font-semibold shadow-[0_10px_30px_-12px_rgba(16,185,129,0.75)] border border-emerald-200/60">
                + New Shelter
              </button>
            </div>
          </header>

          <section className="grid grid-cols-1 md:grid-cols-4 gap-4">
            {[
              { label: "Total Shelters", value: shelters.length, tone: "from-[#6ee7b7]/35 via-[#34d399]/25 to-[#0ea5e9]/25", icon: "🏢" },
              { label: "Total Capacity", value: totalCapacity, tone: "from-[#befae3]/60 via-[#a5f3fc]/40 to-[#60a5fa]/30", icon: "🏠" },
              { label: "Current Animals", value: totalCurrent, tone: "from-[#bbf7d0]/70 via-[#7dd3fc]/55 to-[#22c55e]/45", icon: "🐾" },
              { label: "Occupancy Rate", value: `${occupancyRate}%`, tone: "from-[#c7d2fe]/50 via-[#7c3aed]/15 to-[#22c55e]/30", icon: "📊" },
            ].map((card) => (
              <div key={card.label} className="relative overflow-hidden rounded-2xl bg-white/85 border border-white/70 shadow-lg shadow-emerald-100/60 p-4">
                <div className={`absolute inset-0 bg-gradient-to-br ${card.tone} opacity-80`} />
                <div className="absolute -right-10 -top-10 h-24 w-24 rounded-full bg-white/40 blur-2xl" />
                <div className="relative flex items-start justify-between">
                  <div>
                    <p className="text-sm text-gray-700 font-semibold">{card.label}</p>
                    <p className="text-2xl font-black text-[#0f3526] mt-2 drop-shadow-sm">{card.value}</p>
                  </div>
                  <span className="text-2xl">{card.icon}</span>
                </div>
              </div>
            ))}
          </section>

          {/* Filter Modal Overlay */}
          {filterOpen && <div className="fixed inset-0 z-40 bg-black/30 backdrop-blur-sm" onClick={() => setFilterOpen(false)} />}

          {/* Filter Modal */}
          <div className={`fixed right-0 top-0 h-screen w-full max-w-sm bg-gradient-to-b from-white/98 via-white/96 to-[#f8fdfb]/98 backdrop-blur-xl border-l border-white/50 shadow-2xl shadow-emerald-100/60 transform transition-transform duration-300 z-50 ${filterOpen ? "translate-x-0" : "translate-x-full"}`}>
            <div className="relative h-full flex flex-col">
              <div className="sticky top-0 z-10 border-b border-white/40 bg-gradient-to-b from-white/95 to-white/90 backdrop-blur-md px-5 py-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="h-9 w-9 rounded-xl bg-gradient-to-br from-emerald-100 to-sky-100 flex items-center justify-center text-emerald-600">
                      <FiSliders />
                    </div>
                    <h2 className="text-xl font-bold text-[#0f3526]">Advanced Filters</h2>
                  </div>
                  <button onClick={() => setFilterOpen(false)} className="h-9 w-9 rounded-lg border border-[#e1e9e4] flex items-center justify-center text-gray-500 hover:text-[#0f3526] hover:bg-emerald-50 transition">
                    <FiX />
                  </button>
                </div>
              </div>

              <div className="flex-1 overflow-y-auto px-5 py-6 space-y-6">
                {/* Region Filter */}
                <div className="space-y-3">
                  <div className="flex items-center gap-2 mb-3">
                    <div className="h-6 w-6 rounded-lg bg-emerald-50 text-emerald-600 flex items-center justify-center text-sm">
                      <FiMapPin />
                    </div>
                    <h3 className="text-sm font-bold text-gray-800 uppercase tracking-wider">Region</h3>
                    <div className="h-px flex-1 bg-gradient-to-r from-emerald-200 to-transparent" />
                  </div>
                  <div className="space-y-2">
                    <button
                      onClick={() => setRegion(null)}
                      className={`w-full px-3 py-2 rounded-lg text-xs font-semibold border transition text-left ${
                        region === null ? "bg-gradient-to-br from-emerald-100 to-emerald-50 text-emerald-700 border-emerald-200 shadow-sm" : "bg-white/60 text-gray-700 border-white/60 hover:border-emerald-200 hover:bg-emerald-50/40"
                      }`}
                    >
                      All Regions
                    </button>
                    {uniqueRegions.map((r) => (
                      <button
                        key={r}
                        onClick={() => setRegion(region === r ? null : r)}
                        className={`w-full px-3 py-2 rounded-lg text-xs font-semibold border transition text-left ${
                          region === r ? "bg-gradient-to-br from-emerald-100 to-emerald-50 text-emerald-700 border-emerald-200 shadow-sm" : "bg-white/60 text-gray-700 border-white/60 hover:border-emerald-200 hover:bg-emerald-50/40"
                        }`}
                      >
                        {r}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Search */}
                <div className="space-y-3">
                  <div className="flex items-center gap-2 mb-3">
                    <div className="h-6 w-6 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center text-sm">
                      <FiSearch className="text-sm" />
                    </div>
                    <h3 className="text-sm font-bold text-gray-800 uppercase tracking-wider">Search</h3>
                    <div className="h-px flex-1 bg-gradient-to-r from-blue-200 to-transparent" />
                  </div>
                  <div className="relative">
                    <FiSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" />
                    <input
                      value={query}
                      onChange={(e) => setQuery(e.target.value)}
                      placeholder="Search by name or location..."
                      className="w-full rounded-xl border border-white/60 bg-white/80 backdrop-blur px-9 py-2.5 text-sm text-gray-800 placeholder:text-gray-400 shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-300 focus:border-blue-200 transition"
                    />
                  </div>
                </div>
              </div>

              <div className="sticky bottom-0 border-t border-white/40 bg-gradient-to-t from-white/95 to-white/90 backdrop-blur-md px-5 py-4 flex gap-3">
                <button
                  onClick={() => {
                    setQuery("");
                    setRegion(null);
                  }}
                  className="flex-1 inline-flex items-center justify-center gap-2 px-3 py-2 rounded-xl border border-gray-200 bg-white/80 text-sm font-semibold text-gray-700 hover:border-gray-300 hover:bg-gray-50 transition"
                >
                  <FiRefreshCw className="text-sm" /> Reset
                </button>
                <button onClick={() => setFilterOpen(false)} className="flex-1 inline-flex items-center justify-center px-3 py-2 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-600 text-white text-sm font-semibold shadow-lg shadow-emerald-200/50 hover:shadow-emerald-300/60 transition">
                  Apply Filters
                </button>
              </div>
            </div>
          </div>

          <section className="rounded-3xl bg-white/85 border border-white/70 shadow-xl shadow-emerald-100/60 p-5 relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br from-[#e0f8ef]/70 via-white to-[#dff4ea]/70" />
            <div className="relative flex flex-col gap-4">
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
                <div className="relative w-full sm:w-72">
                  <FiSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" />
                  <input
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder="Search name or location"
                    className="w-full rounded-xl border border-[#e5ece7] bg-white/90 px-9 py-2 text-sm text-gray-800 placeholder:text-gray-500 shadow-sm focus:outline-none focus:ring-2 focus:ring-emerald-200 focus:border-emerald-300"
                  />
                </div>
              </div>

              <div className="relative overflow-x-auto rounded-2xl border border-[#e5ece7] bg-white/80 backdrop-blur">
                <table className="min-w-full text-sm">
                  <thead className="text-gray-700 bg-white/90">
                    <tr>
                      {["Shelter", "Location", "Region", "Capacity", "Occupancy", "Contact", "Status", ""].map((head) => (
                        <th key={head} className="px-4 py-3 text-left font-semibold uppercase text-xs tracking-wide">
                          {head}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#edf3ef]">
                    {filtered.map((shelter) => (
                      <tr key={shelter.id} className="hover:bg-[#f3fbf7]/70 transition">
                        <td className="px-4 py-3">
                          <div>
                            <p className="text-sm font-semibold text-[#0f3526]">{shelter.name}</p>
                            <p className="text-xs text-gray-500">#{shelter.id}</p>
                          </div>
                        </td>
                        <td className="px-4 py-3 text-gray-700 text-sm">{shelter.location}</td>
                        <td className="px-4 py-3">
                          <span className={`inline-flex px-3 py-1 rounded-full text-xs font-bold shadow-sm bg-gradient-to-br ${regionColors[shelter.region]}`}>{shelter.region}</span>
                        </td>
                        <td className="px-4 py-3 text-gray-700 font-semibold">{shelter.capacity}</td>
                        <td className="px-4 py-3">
                          <div className="flex items-center gap-2">
                            <div className="relative h-2 w-20 bg-gray-200 rounded-full overflow-hidden">
                              <div className="h-full bg-gradient-to-r from-emerald-400 to-emerald-600" style={{ width: `${(shelter.current / shelter.capacity) * 100}%` }} />
                            </div>
                            <span className="text-xs font-semibold text-gray-700">{Math.round((shelter.current / shelter.capacity) * 100)}%</span>
                          </div>
                        </td>
                        <td className="px-4 py-3">
                          <div className="text-xs text-gray-600 space-y-1">
                            <div className="flex items-center gap-1">
                              <FiPhone className="h-3 w-3" /> {shelter.phone}
                            </div>
                            <div className="flex items-center gap-1">
                              <FiMail className="h-3 w-3" /> {shelter.email}
                            </div>
                          </div>
                        </td>
                        <td className="px-4 py-3">
                          <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-bold shadow-sm ${statusStyles[shelter.status]}`}>{shelter.status}</span>
                        </td>
                        <td className="px-4 py-3 text-right">
                          <Link href={`/admin/shelters/${shelter.id}`} className="inline-flex items-center justify-center h-8 w-8 rounded-lg border border-[#e5ece7] text-[#0f5132] hover:border-emerald-200 hover:bg-emerald-50 transition">
                            <FiChevronRight />
                          </Link>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
                {filtered.length === 0 && <div className="px-4 py-6 text-center text-sm text-gray-600">No shelters match your filters.</div>}
              </div>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
