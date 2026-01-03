"use client";

import Image from "next/image";
import Link from "next/link";
import { use, useMemo } from "react";
import {
  FiArrowLeft,
  FiCheckCircle,
  FiClock,
  FiTag,
  FiXCircle,
  FiEdit2,
  FiDownload,
  FiActivity,
  FiMapPin,
  FiHeart,
} from "react-icons/fi";

const pets = [
  { id: "01458", name: "Speedy Gonzales", species: "Dog", breed: "Labrador", age: "2y", status: "Available", fee: "$95", weight: "62 lb", color: "Yellow", location: "Downtown Shelter", notes: "Energetic, great with kids.", image: "/Depth%207,%20Frame%200.png" },
  { id: "01459", name: "Bob", species: "Dog", breed: "Labrador", age: "4y", status: "Adopted", fee: "$50", weight: "68 lb", color: "Black", location: "Foster Home", notes: "Calm temperament, house trained.", image: "/Depth%207,%20Frame%200%20(1).png" },
  { id: "01460", name: "Fozzie", species: "Dog", breed: "Labrador", age: "1y", status: "Pending", fee: "$50", weight: "58 lb", color: "Chocolate", location: "Uptown Shelter", notes: "Puppy energy, learning basic commands.", image: "/Depth%207,%20Frame%200%20(2).png" },
  { id: "01461", name: "Pelico", species: "Cat", breed: "Siamese", age: "3y", status: "Medical", fee: "$80", weight: "11 lb", color: "Seal Point", location: "Medical Wing", notes: "Eye medication twice daily.", image: "/Depth%207,%20Frame%200%20(3).png" },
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

export default function PetDetailsPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const pet = useMemo(() => pets.find((p) => p.id === id) ?? pets[0], [id]);
  const healthChecks = [
    { label: "Vaccines", value: "Up to date", tone: "text-emerald-700 bg-emerald-50 border border-emerald-100" },
    { label: "Spay / Neuter", value: "Completed", tone: "text-emerald-700 bg-emerald-50 border border-emerald-100" },
    { label: "Last Exam", value: "Dec 12, 2024", tone: "text-gray-700 bg-white border border-[#e5ece7]" },
    { label: "Microchip", value: "Yes", tone: "text-gray-700 bg-white border border-[#e5ece7]" },
  ];

  const timeline = [
    { title: "Intake", date: "Nov 20, 2024", detail: "Arrived at Downtown Shelter" },
    { title: "Medical", date: "Dec 02, 2024", detail: "Physical exam + vaccinations" },
    { title: "Behavior", date: "Dec 10, 2024", detail: "Cleared for adoption" },
    { title: "Applications", date: "Jan 02, 2025", detail: "2 active applications" },
  ];

  return (
    <div className="relative px-4 sm:px-6 lg:px-10 py-8">
      <div className="w-full max-w-[calc(100vw-2rem)] xl:max-w-[calc(100vw-18rem)] 2xl:max-w-6xl mx-auto space-y-6">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-3 flex-wrap">
            <Link
              href="/admin/all-pets"
              className="inline-flex items-center gap-2 px-3 py-2 rounded-xl border border-[#dfe9e2] text-sm font-semibold text-[#0f3526] hover:border-[#0f5132] bg-white/80 shadow-sm"
            >
              <FiArrowLeft /> Back to all pets
            </Link>
            <span className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-bold shadow-sm ${statusStyles[pet.status]}`}>
              {statusIcon[pet.status]} {pet.status}
            </span>
            <span className="px-3 py-1.5 rounded-full text-xs font-semibold text-gray-700 bg-white/80 border border-[#e5ece7]">ID #{pet.id}</span>
          </div>
          <div className="flex items-center gap-2">
            <button className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-white/80 border border-[#dfe9e2] text-sm font-semibold text-[#0f3526] hover:border-[#0f5132] shadow-sm">
              <FiDownload /> Export record
            </button>
            <button className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-gradient-to-r from-[#16a34a] via-[#0ea5e9] to-[#22c55e] text-white text-sm font-semibold shadow-[0_10px_30px_-12px_rgba(16,185,129,0.75)] border border-emerald-200/60">
              <FiEdit2 /> Edit pet
            </button>
          </div>
        </div>

        <section className="grid grid-cols-1 lg:grid-cols-3 gap-4">
          <div className="lg:col-span-2 relative overflow-hidden rounded-3xl bg-white/85 border border-white/70 shadow-xl shadow-emerald-100/60 p-5">
            <div className="absolute inset-0 bg-gradient-to-br from-[#e0f8ef]/80 via-[#d7f3ff]/60 to-white/70" />
            <div className="relative flex flex-col md:flex-row gap-5 items-center md:items-start">
              <div className="relative h-48 w-full md:w-64 rounded-2xl overflow-hidden bg-white border border-white/70 shadow-inner shadow-emerald-100/70">
                <Image src={pet.image} alt={`${pet.name} photo`} fill className="object-cover" sizes="(min-width: 768px) 256px, 100vw" />
              </div>
              <div className="relative flex-1 space-y-3">
                <div className="flex items-center gap-3 flex-wrap">
                  <h1 className="text-3xl font-black text-[#0f3526]">{pet.name}</h1>
                  <span className="px-3 py-1.5 rounded-full text-xs font-bold text-emerald-700 bg-emerald-50 border border-emerald-100 inline-flex items-center gap-2">
                    <FiHeart /> Adoption ready
                  </span>
                </div>
                <p className="text-sm text-gray-700">{pet.notes}</p>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 text-sm">
                  {[{ label: "Species", value: pet.species }, { label: "Breed", value: pet.breed }, { label: "Age", value: pet.age }, { label: "Weight", value: pet.weight }, { label: "Color", value: pet.color }, { label: "Fee", value: pet.fee }].map((item) => (
                    <div key={item.label} className="rounded-2xl bg-white/80 border border-[#e5ece7] px-3 py-3 shadow-sm">
                      <p className="text-xs text-gray-500 font-semibold uppercase tracking-wide">{item.label}</p>
                      <p className="text-sm font-semibold text-[#0f3526]">{item.value}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className="relative rounded-3xl bg-white/85 border border-white/70 shadow-xl shadow-emerald-100/60 p-5 overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br from-[#e0f8ef]/70 via-[#f0fdf4]/70 to-white/60" />
            <div className="relative space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-bold text-[#0f3526]">Profile</h3>
                <span className="text-xs px-2 py-1 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-100">Updated</span>
              </div>
              <div className="space-y-3 text-sm text-gray-700">
                <div className="flex items-center gap-2"><FiMapPin className="text-emerald-600" /> {pet.location}</div>
                <div className="flex items-center gap-2"><FiActivity className="text-emerald-600" /> Energy: Moderate</div>
                <div className="flex items-center gap-2"><FiHeart className="text-emerald-600" /> Good with: Kids, Dogs</div>
              </div>
              <div className="grid grid-cols-2 gap-2 text-sm">
                {healthChecks.map((item) => (
                  <div key={item.label} className={`rounded-2xl px-3 py-3 shadow-sm ${item.tone}`}>
                    <p className="text-xs font-semibold uppercase tracking-wide">{item.label}</p>
                    <p className="text-sm font-semibold">{item.value}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="grid grid-cols-1 lg:grid-cols-3 gap-4">
          <div className="lg:col-span-2 rounded-3xl bg-white/85 border border-white/70 shadow-xl shadow-emerald-100/60 p-5 relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br from-[#e0f8ef]/70 via-white to-[#dff4ea]/70" />
            <div className="relative space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-bold text-[#0f3526]">Adoption timeline</h3>
                <span className="text-xs text-emerald-700 font-semibold bg-emerald-50/90 px-3 py-1 rounded-full border border-emerald-100">In progress</span>
              </div>
              <div className="space-y-3">
                {timeline.map((item, idx) => (
                  <div key={item.title} className="flex gap-4 items-start">
                    <div className="flex flex-col items-center">
                      <div className="h-10 w-10 rounded-full border border-emerald-100 bg-white/80 flex items-center justify-center text-emerald-700 font-bold">{idx + 1}</div>
                      {idx < timeline.length - 1 && <div className="h-8 w-px bg-emerald-100" />}
                    </div>
                    <div className="flex-1 rounded-2xl border border-[#e5ece7] bg-white/80 px-4 py-3 shadow-sm">
                      <p className="text-xs uppercase tracking-wide text-gray-500 font-semibold">{item.date}</p>
                      <p className="text-sm font-bold text-[#0f3526]">{item.title}</p>
                      <p className="text-sm text-gray-700">{item.detail}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="rounded-3xl bg-white/85 border border-white/70 shadow-xl shadow-emerald-100/60 p-5 relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br from-[#e0f8ef]/70 via-[#f0fdf4]/70 to-white/60" />
            <div className="relative space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-bold text-[#0f3526]">Adoption metrics</h3>
                <span className="text-xs text-emerald-700 font-semibold bg-emerald-50/90 px-3 py-1 rounded-full border border-emerald-100">Live</span>
              </div>
              <div className="grid grid-cols-2 gap-3 text-sm">
                {[{ label: "Applications", value: "2 active" }, { label: "Views this week", value: "184" }, { label: "Avg. stay", value: "24 days" }, { label: "Meet & greets", value: "3 scheduled" }].map((item) => (
                  <div key={item.label} className="rounded-2xl bg-white/80 border border-[#e5ece7] px-3 py-3 shadow-sm">
                    <p className="text-xs text-gray-500 font-semibold uppercase tracking-wide">{item.label}</p>
                    <p className="text-sm font-semibold text-[#0f3526]">{item.value}</p>
                  </div>
                ))}
              </div>
              <div className="rounded-2xl border border-[#e5ece7] bg-white/80 px-4 py-3 shadow-sm text-sm text-gray-700">
                Notes: keep daily enrichment and continue leash training.
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
