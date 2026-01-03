"use client";

import Image from "next/image";
import Link from "next/link";
import { useMemo, useState } from "react";
import { FiSearch, FiFilter, FiTag, FiCheckCircle, FiClock, FiXCircle, FiX, FiSliders, FiRefreshCw } from "react-icons/fi";

const pets = [
  { id: "01458", name: "Speedy Gonzales", species: "Dog", breed: "Labrador", age: "2y", color: "Yellow", status: "Available", fee: "$95", image: "/Depth%207,%20Frame%200.png" },
  { id: "01459", name: "Bob", species: "Dog", breed: "Labrador", age: "4y", color: "Black", status: "Adopted", fee: "$50", image: "/Depth%207,%20Frame%200%20(1).png" },
  { id: "01460", name: "Fozzie", species: "Dog", breed: "Labrador", age: "1y", color: "Chocolate", status: "Pending", fee: "$50", image: "/Depth%207,%20Frame%200%20(2).png" },
  { id: "01461", name: "Pelico", species: "Cat", breed: "Siamese", age: "3y", color: "Seal Point", status: "Medical", fee: "$80", image: "/Depth%207,%20Frame%200%20(3).png" },
  { id: "01462", name: "Stuart", species: "Cat", breed: "Tabby", age: "6m", color: "Orange", status: "Available", fee: "$60", image: "/Depth%207,%20Frame%200.png" },
  { id: "01463", name: "Madison", species: "Dog", breed: "Beagle", age: "3y", color: "Tricolor", status: "Pending", fee: "$70", image: "/Depth%207,%20Frame%200%20(1).png" },
  { id: "01464", name: "Lilly", species: "Rabbit", breed: "Holland Lop", age: "8m", color: "White", status: "Available", fee: "$35", image: "/Depth%207,%20Frame%200%20(2).png" },
  { id: "01465", name: "Bethany", species: "Dog", breed: "Shepherd", age: "5y", color: "Brown", status: "Adopted", fee: "$50", image: "/Depth%207,%20Frame%200%20(3).png" },
];

const statusStyles: Record<string, string> = {
  Available: "bg-emerald-50 text-emerald-700 border border-emerald-100",
  Pending: "bg-amber-50 text-amber-700 border border-amber-100",
  Adopted: "bg-sky-50 text-sky-700 border border-sky-100",
  Medical: "bg-rose-50 text-rose-700 border border-rose-100",
};

const statusIcon: Record<string, JSX.Element> = {
  Available: <FiCheckCircle />,
  Pending: <FiClock />,
  Adopted: <FiTag />,
  Medical: <FiXCircle />,
};

export default function AllPetsPage() {
  const [query, setQuery] = useState("");
  const [status, setStatus] = useState<string | null>(null);
  const [species, setSpecies] = useState<string | null>(null);
  const [breed, setBreed] = useState<string | null>(null);
  const [age, setAge] = useState<string | null>(null);
  const [color, setColor] = useState<string | null>(null);
  const [filterOpen, setFilterOpen] = useState(false);
  const activeStatus = status ?? "All";

  const uniqueSpecies = Array.from(new Set(pets.map((p) => p.species))).sort();
  const uniqueBreeds = Array.from(new Set(pets.filter((p) => !species || p.species === species).map((p) => p.breed))).sort();
  const uniqueAges = Array.from(new Set(pets.map((p) => p.age))).sort();
  const uniqueColors = Array.from(new Set(pets.map((p) => p.color))).sort();
  const handleStatusClick = (s: string) => {
    if (s === "All") {
      setStatus(null);
      return;
    }
    setStatus((prev) => (prev === s ? null : s));
  };
  const filtered = useMemo(() => {
    return pets.filter((pet) => {
      const matchesQuery = `${pet.name} ${pet.species} ${pet.breed}`.toLowerCase().includes(query.toLowerCase());
      const matchesStatus = status ? pet.status === status : true;
      const matchesSpecies = species ? pet.species === species : true;
      const matchesBreed = breed ? pet.breed === breed : true;
      const matchesAge = age ? pet.age === age : true;
      const matchesColor = color ? pet.color === color : true;
      return matchesQuery && matchesStatus && matchesSpecies && matchesBreed && matchesAge && matchesColor;
    });
  }, [query, status, species, breed, age, color]);

  return (
    <div className="relative min-h-screen bg-gradient-to-br from-[#e7f6ef] via-[#dff4ea] to-[#d1eadf] text-gray-900">
      <div className="pointer-events-none absolute -top-32 -right-10 h-80 w-80 rounded-full bg-gradient-to-br from-[#22c55e]/22 via-[#0ea5e9]/18 to-transparent blur-3xl" />
      <div className="pointer-events-none absolute top-10 -left-16 h-72 w-72 rounded-full bg-gradient-to-br from-[#6ee7b7]/22 via-[#a5f3fc]/22 to-transparent blur-3xl" />

      <div className="relative px-4 sm:px-6 lg:px-10 py-8">
        <div className="w-full max-w-[calc(100vw-2rem)] xl:max-w-[calc(100vw-18rem)] 2xl:max-w-6xl mx-auto space-y-6">
          <header className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-xs uppercase tracking-[0.2em] text-emerald-700 font-semibold">Inventory</p>
              <h1 className="text-3xl font-black text-[#0f3526]">All Pets</h1>
              <p className="text-sm text-gray-600 mt-1">Track availability, status, and adoption readiness.</p>
            </div>
            <div className="flex items-center gap-2 flex-wrap">
              <button onClick={() => setFilterOpen(true)} className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-white/80 border border-[#dfe9e2] text-sm font-semibold text-[#0f3526] hover:border-[#0f5132] shadow-sm">
                <FiFilter /> Filters
              </button>
            </div>

        {/* Filter Modal Overlay */}
        {filterOpen && (
          <div className="fixed inset-0 z-40 bg-black/30 backdrop-blur-sm" onClick={() => setFilterOpen(false)} />
        )}

        {/* Filter Modal */}
        <div
          className={`fixed right-0 top-0 h-screen w-full max-w-sm bg-gradient-to-b from-white/98 via-white/96 to-[#f8fdfb]/98 backdrop-blur-xl border-l border-white/50 shadow-2xl shadow-emerald-100/60 transform transition-transform duration-300 z-50 ${
            filterOpen ? "translate-x-0" : "translate-x-full"
          }`}
        >
          <div className="relative h-full flex flex-col">
            {/* Header */}
            <div className="sticky top-0 z-10 border-b border-white/40 bg-gradient-to-b from-white/95 to-white/90 backdrop-blur-md px-5 py-4">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div className="h-9 w-9 rounded-xl bg-gradient-to-br from-emerald-100 to-sky-100 flex items-center justify-center text-emerald-600">
                    <FiSliders />
                  </div>
                  <h2 className="text-xl font-bold text-[#0f3526]">Advanced Filters</h2>
                </div>
                <button
                  onClick={() => setFilterOpen(false)}
                  className="h-9 w-9 rounded-lg border border-[#e1e9e4] flex items-center justify-center text-gray-500 hover:text-[#0f3526] hover:bg-emerald-50 transition"
                >
                  <FiX />
                </button>
              </div>

              {/* Active Filters Summary */}
              {(status || species || breed || age || color) && (
                <div className="flex items-center gap-2 flex-wrap text-xs">
                  {status && <span className="px-2 py-1 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-100 font-semibold">{status}</span>}
                  {species && <span className="px-2 py-1 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-100 font-semibold">{species}</span>}
                  {breed && <span className="px-2 py-1 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-100 font-semibold">{breed}</span>}
                  {age && <span className="px-2 py-1 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-100 font-semibold">{age}</span>}
                  {color && <span className="px-2 py-1 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-100 font-semibold">{color}</span>}
                </div>
              )}
            </div>

            {/* Filter Content */}
            <div className="flex-1 overflow-y-auto px-5 py-6 space-y-6">
              {/* Status Filter */}
              <div className="space-y-3">
                <div className="flex items-center gap-2 mb-3">
                  <div className="h-6 w-6 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center text-sm"><FiCheckCircle /></div>
                  <h3 className="text-sm font-bold text-gray-800 uppercase tracking-wider">Status</h3>
                  <div className="h-px flex-1 bg-gradient-to-r from-blue-200 to-transparent" />
                </div>
                <div className="grid grid-cols-2 gap-2">
                  {["All", "Available", "Pending", "Adopted", "Medical"].map((s) => (
                    <button
                      key={s}
                      onClick={() => handleStatusClick(s)}
                      className={`px-3 py-2 rounded-lg text-xs font-semibold border transition ${
                        activeStatus === s
                          ? "bg-gradient-to-br from-blue-100 to-blue-50 text-blue-700 border-blue-200 shadow-sm"
                          : "bg-white/60 text-gray-700 border-white/60 hover:border-blue-200 hover:bg-blue-50/40"
                      }`}
                    >
                      {s}
                    </button>
                  ))}
                </div>
              </div>

              {/* Species Filter */}
              <div className="space-y-3">
                <div className="flex items-center gap-2 mb-3">
                  <div className="h-6 w-6 rounded-lg bg-purple-50 text-purple-600 flex items-center justify-center text-sm">🐾</div>
                  <h3 className="text-sm font-bold text-gray-800 uppercase tracking-wider">Species</h3>
                  <div className="h-px flex-1 bg-gradient-to-r from-purple-200 to-transparent" />
                </div>
                <div className="space-y-2">
                  <button
                    onClick={() => setSpecies(null)}
                    className={`w-full px-3 py-2 rounded-lg text-xs font-semibold border transition text-left ${
                      species === null
                        ? "bg-gradient-to-br from-purple-100 to-purple-50 text-purple-700 border-purple-200 shadow-sm"
                        : "bg-white/60 text-gray-700 border-white/60 hover:border-purple-200 hover:bg-purple-50/40"
                    }`}
                  >
                    All Species
                  </button>
                  {uniqueSpecies.map((s) => (
                    <button
                      key={s}
                      onClick={() => setSpecies(species === s ? null : s)}
                      className={`w-full px-3 py-2 rounded-lg text-xs font-semibold border transition text-left ${
                        species === s
                          ? "bg-gradient-to-br from-purple-100 to-purple-50 text-purple-700 border-purple-200 shadow-sm"
                          : "bg-white/60 text-gray-700 border-white/60 hover:border-purple-200 hover:bg-purple-50/40"
                      }`}
                    >
                      {s}
                    </button>
                  ))}
                </div>
              </div>

              {/* Breed Filter */}
              <div className="space-y-3">
                <div className="flex items-center gap-2 mb-3">
                  <div className="h-6 w-6 rounded-lg bg-amber-50 text-amber-600 flex items-center justify-center text-sm">🏷️</div>
                  <h3 className="text-sm font-bold text-gray-800 uppercase tracking-wider">Breed</h3>
                  <div className="h-px flex-1 bg-gradient-to-r from-amber-200 to-transparent" />
                </div>
                <div className="space-y-2">
                  <button
                    onClick={() => setBreed(null)}
                    className={`w-full px-3 py-2 rounded-lg text-xs font-semibold border transition text-left ${
                      breed === null
                        ? "bg-gradient-to-br from-amber-100 to-amber-50 text-amber-700 border-amber-200 shadow-sm"
                        : "bg-white/60 text-gray-700 border-white/60 hover:border-amber-200 hover:bg-amber-50/40"
                    }`}
                  >
                    All Breeds
                  </button>
                  {uniqueBreeds.map((b) => (
                    <button
                      key={b}
                      onClick={() => setBreed(breed === b ? null : b)}
                      className={`w-full px-3 py-2 rounded-lg text-xs font-semibold border transition text-left ${
                        breed === b
                          ? "bg-gradient-to-br from-amber-100 to-amber-50 text-amber-700 border-amber-200 shadow-sm"
                          : "bg-white/60 text-gray-700 border-white/60 hover:border-amber-200 hover:bg-amber-50/40"
                      }`}
                    >
                      {b}
                    </button>
                  ))}
                </div>
              </div>

              {/* Age Filter */}
              <div className="space-y-3">
                <div className="flex items-center gap-2 mb-3">
                  <div className="h-6 w-6 rounded-lg bg-rose-50 text-rose-600 flex items-center justify-center text-sm"><FiClock className="text-sm" /></div>
                  <h3 className="text-sm font-bold text-gray-800 uppercase tracking-wider">Age</h3>
                  <div className="h-px flex-1 bg-gradient-to-r from-rose-200 to-transparent" />
                </div>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    onClick={() => setAge(null)}
                    className={`px-3 py-2 rounded-lg text-xs font-semibold border transition col-span-2 ${
                      age === null
                        ? "bg-gradient-to-br from-rose-100 to-rose-50 text-rose-700 border-rose-200 shadow-sm"
                        : "bg-white/60 text-gray-700 border-white/60 hover:border-rose-200 hover:bg-rose-50/40"
                    }`}
                  >
                    All Ages
                  </button>
                  {uniqueAges.map((a) => (
                    <button
                      key={a}
                      onClick={() => setAge(age === a ? null : a)}
                      className={`px-3 py-2 rounded-lg text-xs font-semibold border transition ${
                        age === a
                          ? "bg-gradient-to-br from-rose-100 to-rose-50 text-rose-700 border-rose-200 shadow-sm"
                          : "bg-white/60 text-gray-700 border-white/60 hover:border-rose-200 hover:bg-rose-50/40"
                      }`}
                    >
                      {a}
                    </button>
                  ))}
                </div>
              </div>

              {/* Color Filter */}
              <div className="space-y-3">
                <div className="flex items-center gap-2 mb-3">
                  <div className="h-6 w-6 rounded-lg bg-indigo-50 text-indigo-600 flex items-center justify-center text-sm">🎨</div>
                  <h3 className="text-sm font-bold text-gray-800 uppercase tracking-wider">Color</h3>
                  <div className="h-px flex-1 bg-gradient-to-r from-indigo-200 to-transparent" />
                </div>
                <div className="space-y-2">
                  <button
                    onClick={() => setColor(null)}
                    className={`w-full px-3 py-2 rounded-lg text-xs font-semibold border transition text-left ${
                      color === null
                        ? "bg-gradient-to-br from-indigo-100 to-indigo-50 text-indigo-700 border-indigo-200 shadow-sm"
                        : "bg-white/60 text-gray-700 border-white/60 hover:border-indigo-200 hover:bg-indigo-50/40"
                    }`}
                  >
                    All Colors
                  </button>
                  {uniqueColors.map((c) => (
                    <button
                      key={c}
                      onClick={() => setColor(color === c ? null : c)}
                      className={`w-full px-3 py-2 rounded-lg text-xs font-semibold border transition text-left ${
                        color === c
                          ? "bg-gradient-to-br from-indigo-100 to-indigo-50 text-indigo-700 border-indigo-200 shadow-sm"
                          : "bg-white/60 text-gray-700 border-white/60 hover:border-indigo-200 hover:bg-indigo-50/40"
                      }`}
                    >
                      {c}
                    </button>
                  ))}
                </div>
              </div>

              {/* Search */}
              <div className="space-y-3">
                <div className="flex items-center gap-2 mb-3">
                  <div className="h-6 w-6 rounded-lg bg-teal-50 text-teal-600 flex items-center justify-center text-sm"><FiSearch className="text-sm" /></div>
                  <h3 className="text-sm font-bold text-gray-800 uppercase tracking-wider">Search</h3>
                  <div className="h-px flex-1 bg-gradient-to-r from-teal-200 to-transparent" />
                </div>
                <div className="relative">
                  <FiSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" />
                  <input
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder="Search by name..."
                    className="w-full rounded-xl border border-white/60 bg-white/80 backdrop-blur px-9 py-2.5 text-sm text-gray-800 placeholder:text-gray-400 shadow-sm focus:outline-none focus:ring-2 focus:ring-teal-300 focus:border-teal-200 transition"
                  />
                </div>
              </div>
            </div>

            {/* Footer */}
            <div className="sticky bottom-0 border-t border-white/40 bg-gradient-to-t from-white/95 to-white/90 backdrop-blur-md px-5 py-4 flex gap-3">
              <button
                onClick={() => {
                  setQuery("");
                  setStatus(null);
                  setSpecies(null);
                  setBreed(null);
                  setAge(null);
                  setColor(null);
                }}
                className="flex-1 inline-flex items-center justify-center gap-2 px-3 py-2 rounded-xl border border-gray-200 bg-white/80 text-sm font-semibold text-gray-700 hover:border-gray-300 hover:bg-gray-50 transition"
              >
                <FiRefreshCw className="text-sm" /> Reset
              </button>
              <button
                onClick={() => setFilterOpen(false)}
                className="flex-1 inline-flex items-center justify-center px-3 py-2 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-600 text-white text-sm font-semibold shadow-lg shadow-emerald-200/50 hover:shadow-emerald-300/60 transition"
              >
                Apply Filters
              </button>
            </div>
          </div>
        </div>
          </header>

          <section className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {[{ label: "Total Pets", value: 128, tone: "from-[#6ee7b7]/60 via-[#34d399]/50 to-[#0ea5e9]/40" }, { label: "Available", value: 83, tone: "from-[#bbf7d0]/70 via-[#22c55e]/50 to-[#7dd3fc]/40" }, { label: "Pending / Medical", value: 25, tone: "from-[#fde68a]/60 via-[#f59e0b]/40 to-[#fb7185]/40" }].map((card) => (
              <div key={card.label} className="relative overflow-hidden rounded-2xl bg-white/85 border border-white/70 shadow-lg shadow-emerald-100/60 p-4">
                <div className={`absolute inset-0 bg-gradient-to-br ${card.tone} opacity-80`} />
                <div className="absolute -right-10 -top-10 h-24 w-24 rounded-full bg-white/40 blur-2xl" />
                <div className="relative">
                  <p className="text-sm text-gray-700 font-semibold">{card.label}</p>
                  <p className="text-3xl font-black text-[#0f3526] mt-2 drop-shadow-sm">{card.value}</p>
                </div>
              </div>
            ))}
          </section>

          <section className="rounded-3xl bg-white/85 border border-white/70 shadow-xl shadow-emerald-100/60 p-5 relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br from-[#e0f8ef]/70 via-white to-[#dff4ea]/70" />
            <div className="relative flex flex-col gap-4">
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
                <div className="flex items-center gap-2 w-full sm:w-auto">
                  <div className="relative w-full sm:w-72">
                    <FiSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" />
                    <input
                      value={query}
                      onChange={(e) => setQuery(e.target.value)}
                      placeholder="Search name, breed, or species"
                      className="w-full rounded-xl border border-[#e5ece7] bg-white/90 px-9 py-2 text-sm text-gray-800 placeholder:text-gray-500 shadow-sm focus:outline-none focus:ring-2 focus:ring-emerald-200 focus:border-emerald-300"
                    />
                  </div>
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
                      {["Pet", "Species", "Breed", "Age", "Status", "Fee", ""].map((head) => (
                        <th key={head} className="px-4 py-3 text-left font-semibold uppercase text-xs tracking-wide">
                          {head}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#edf3ef]">
                    {filtered.map((pet) => (
                      <tr key={pet.id} className="hover:bg-[#f3fbf7]/70 transition">
                        <td className="px-4 py-3">
                          <div className="flex items-center gap-3">
                            <div className="relative h-10 w-10 rounded-xl overflow-hidden border border-[#d5efe1] bg-white/80">
                              <Image src={pet.image} alt={`${pet.name} photo`} fill className="object-cover" sizes="40px" />
                            </div>
                            <div>
                              <p className="text-sm font-semibold text-[#0f3526]">{pet.name}</p>
                              <p className="text-xs text-gray-500">#{pet.id}</p>
                            </div>
                          </div>
                        </td>
                        <td className="px-4 py-3 text-gray-700">{pet.species}</td>
                        <td className="px-4 py-3 text-gray-700">{pet.breed}</td>
                        <td className="px-4 py-3 text-gray-700">{pet.age}</td>
                        <td className="px-4 py-3">
                          <span className={`inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-bold shadow-sm ${statusStyles[pet.status]}`}>
                            {statusIcon[pet.status]}
                            {pet.status}
                          </span>
                        </td>
                        <td className="px-4 py-3 text-[#0f5132] font-semibold">{pet.fee}</td>
                        <td className="px-4 py-3 text-right">
                          <Link
                            href={`/admin/pets/${pet.id}`}
                            className="inline-flex px-3 py-1.5 rounded-lg border border-[#e5ece7] text-sm font-semibold text-[#0f3526] hover:border-emerald-200 hover:text-emerald-700"
                          >
                            Details
                          </Link>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
                {filtered.length === 0 && (
                  <div className="px-4 py-6 text-center text-sm text-gray-600">No pets match your filters.</div>
                )}
              </div>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
