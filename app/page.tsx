import Image from "next/image";
import Link from "next/link";

const featuredPets = [
  {
    id: 1,
    name: "Hazel",
    tag: "Calm & cuddly",
    image: "https://images.unsplash.com/photo-1517849845537-4d257902454a?w=600&q=80",
  },
  {
    id: 2,
    name: "Onyx",
    tag: "Playful buddy",
    image: "https://images.unsplash.com/photo-1518020382113-a7e8fc38eac9?w=600&q=80",
  },
  {
    id: 3,
    name: "Tibbles",
    tag: "Indoor friendly",
    image: "https://images.unsplash.com/photo-1518791841217-8f162f1e1131?w=600&q=80",
  },
  {
    id: 4,
    name: "Chanel",
    tag: "Beach lover",
    image: "https://images.unsplash.com/photo-1504595403659-9088ce801e29?w=600&q=80",
  },
];

const steps = [
  {
    title: "Take the quiz",
    desc: "Tell us about your lifestyle, space, and energy level.",
  },
  {
    title: "Browse matches",
    desc: "See pets curated for you with verified shelter profiles.",
  },
  {
    title: "Apply & adopt",
    desc: "Submit an application and schedule a meet-and-greet.",
  },
];

const testimonials = [
  {
    name: "Gavin Reynolds",
    role: "Adopter from NYC",
    quote:
      "The match quiz was spot on. We found Luna within a week and the shelter process was seamless.",
  },
  {
    name: "Priya M.",
    role: "Volunteer, Happy Paws",
    quote:
      "Having verified profiles and applications in one place saves us hours and gets pets home faster.",
  },
];

export default function Home() {
  return (
    <>
    <div className="min-h-screen bg-gradient-to-b from-[#f2fbf6] via-white to-[#e8f7ef] text-gray-900">
      {/* Hero */}
      <section className="relative px-4 sm:px-6 lg:px-10 pt-8 pb-14">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center justify-between text-sm font-semibold text-[#1f3a2d] mb-6">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#0f5132] to-[#1fa36c] text-white flex items-center justify-center font-black">
                PM
              </div>
              <span className="text-base font-bold">Paw Match</span>
            </div>
            <div className="hidden sm:flex items-center gap-6">
              <Link href="/auth/register" className="hover:text-[#0f5132]">Sign Up</Link>
              <Link href="/auth/login" className="hover:text-[#0f5132]">Log In</Link>
            </div>
          </div>

          <div className="relative overflow-hidden bg-gradient-to-r from-[#0f5132] via-[#17834f] to-[#1fa36c] rounded-[36px] shadow-[0_25px_70px_rgba(15,81,50,0.25)]">
            <div className="absolute inset-0 bg-gradient-to-r from-black/25 via-black/10 to-transparent" />
            <div className="grid lg:grid-cols-2">
              <div className="relative z-10 px-8 sm:px-10 lg:px-12 py-14 flex flex-col justify-center text-white space-y-6">
                <p className="inline-flex items-center gap-2 bg-white/10 px-4 py-2 rounded-full text-sm font-semibold w-max">
                  <span className="text-[#d9ff97]">●</span> Verified shelters & trusted matches
                </p>
                <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black leading-tight tracking-tight">
                  Find the right dog for you
                </h1>
                <p className="text-lg text-white/80 max-w-xl">
                  Take our interactive quiz to find the perfect dog to adopt, then connect with local shelters in minutes.
                </p>
              </div>

              <div className="relative h-[460px] lg:h-full">
                <Image
                  src="https://images.unsplash.com/photo-1507146426996-ef05306b995a?w=1400&q=80"
                  alt="Golden retriever"
                  fill
                  className="object-cover"
                  priority
                />
              </div>
            </div>
          </div>

          {/* Pill filters */}
          <div className="relative -mt-10 sm:-mt-12 max-w-5xl mx-auto">
            <div className="bg-white rounded-full shadow-[0_14px_40px_rgba(18,80,52,0.12)] border border-[#dff3e8] px-3 sm:px-6 py-3 flex flex-col sm:flex-row items-stretch sm:items-center gap-3 sm:gap-0 overflow-hidden">
              <div className="flex-1 flex items-center gap-2 px-4 py-2 sm:border-r border-[#e7f6ee]">
                <span className="text-[#0f5132] font-semibold">📍</span>
                <input
                  aria-label="Enter location"
                  placeholder="Enter your location"
                  className="flex-1 bg-transparent text-[#1f3a2d] placeholder-[#6c8a7a] focus:outline-none"
                />
              </div>
              <button className="flex-1 sm:flex-none sm:w-40 text-[#1f3a2d] font-semibold px-4 py-3 hover:bg-[#f0fbf5] transition">Find a dog</button>
              <button className="flex-1 sm:flex-none sm:w-40 text-[#1f3a2d] font-semibold px-4 py-3 sm:border-l sm:border-r border-[#e7f6ee] hover:bg-[#f0fbf5] transition">Find a cat</button>
              <button className="flex-1 sm:flex-none sm:w-44 text-[#1f3a2d] font-semibold px-4 py-3 hover:bg-[#f0fbf5] transition">Find other pets</button>
            </div>
          </div>
        </div>
      </section>

      {/* Featured pets */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 py-12">
        <div className="flex items-center justify-between mb-6">
          <div>
            <p className="text-emerald-700 font-semibold">Recommended for you</p>
            <h2 className="text-3xl font-black text-gray-900">Popular pets near you</h2>
          </div>
          <Link href="/adopter/browse-pets" className="text-emerald-700 font-semibold">
            See more →
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
          {featuredPets.map((pet) => (
            <div key={pet.id} className="group bg-white rounded-2xl shadow-lg overflow-hidden border border-emerald-100 hover:-translate-y-1 hover:shadow-xl transition-all">
              <div className="relative aspect-square">
                <Image src={pet.image} alt={pet.name} fill className="object-cover group-hover:scale-105 transition-transform duration-500" />
              </div>
              <div className="p-4 flex items-center justify-between">
                <div>
                  <p className="text-sm text-emerald-700 font-semibold">{pet.tag}</p>
                  <p className="text-lg font-bold text-gray-900">{pet.name}</p>
                </div>
                <Link
                  href={`/adopter/pet-details/${pet.id}`}
                  className="text-emerald-700 font-bold text-sm hover:text-emerald-900"
                >
                  View
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Steps */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 py-12">
        <div className="bg-white rounded-[28px] shadow-xl border border-emerald-100 p-8 md:p-10">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-6">
            <div>
              <p className="text-emerald-700 font-semibold">How it works</p>
              <h2 className="text-3xl font-black text-gray-900">Adopt in three easy steps</h2>
            </div>
            <Link
              href="/adopter/pet-quiz"
              className="px-5 py-3 rounded-2xl bg-gradient-to-r from-emerald-600 to-teal-600 text-white font-bold shadow-lg hover:-translate-y-0.5 transition"
            >
              Start now
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {steps.map((step, idx) => (
              <div key={step.title} className="bg-emerald-50 rounded-2xl p-6 border border-emerald-100">
                <div className="w-10 h-10 rounded-full bg-white text-emerald-700 font-black flex items-center justify-center mb-4 shadow">
                  {idx + 1}
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">{step.title}</h3>
                <p className="text-gray-700">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch">
          <div className="lg:col-span-1 bg-gradient-to-br from-emerald-700 to-teal-600 text-white rounded-[28px] p-8 shadow-xl relative overflow-hidden">
            <div className="absolute -right-10 -bottom-10 w-40 h-40 bg-white/10 rounded-full blur-3xl" />
            <h2 className="text-3xl font-black mb-3">Why adopters love us</h2>
            <p className="text-white/80 text-lg">Verified shelters, fast responses, and matches that feel personal.</p>
            <div className="mt-6 inline-flex items-center gap-2 bg-white/15 px-4 py-2 rounded-full text-sm font-semibold">
              4.9★ average rating
            </div>
          </div>

          {testimonials.map((item) => (
            <div key={item.name} className="bg-white rounded-[24px] p-6 shadow-lg border border-emerald-100 flex flex-col gap-3">
              <p className="text-gray-800 text-lg leading-relaxed">“{item.quote}”</p>
              <div className="pt-2">
                <p className="font-bold text-emerald-800">{item.name}</p>
                <p className="text-sm text-gray-600">{item.role}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Final CTA */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 pb-16">
        <div className="rounded-[28px] bg-gradient-to-r from-emerald-700 via-emerald-600 to-teal-600 text-white p-10 shadow-2xl flex flex-col md:flex-row md:items-center md:justify-between gap-6 overflow-hidden relative">
          <div className="absolute -left-10 top-10 w-36 h-36 bg-white/10 rounded-full blur-2xl" />
          <div className="absolute right-0 bottom-0 w-48 h-48 bg-emerald-400/20 rounded-full blur-3xl" />
          <div className="relative space-y-2">
            <p className="text-white/80 font-semibold">Ready to adopt?</p>
            <h3 className="text-3xl md:text-4xl font-black">Start your adoption journey today</h3>
            <p className="text-white/80 max-w-2xl">Answer a few questions, get matched, and connect with verified shelters in minutes.</p>
          </div>
          <div className="relative flex flex-col sm:flex-row gap-3">
            <Link
              href="/adopter/pet-quiz"
              className="px-6 py-3 rounded-2xl bg-white text-emerald-800 font-bold shadow-lg hover:-translate-y-0.5 transition"
            >
              Take the Quiz
            </Link>
            <Link
              href="/adopter/shelters"
              className="px-6 py-3 rounded-2xl border-2 border-white/60 text-white font-bold hover:bg-white/10 transition"
            >
              Explore Shelters
            </Link>
          </div>
        </div>
      </section>
    </div>
    </>
  );
}
