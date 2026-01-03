import Link from 'next/link';

export default function BrowseAllCTA() {
  return (
    <div className="bg-gradient-to-r from-[#22c55e] to-green-400 rounded-2xl p-10 shadow-lg">
      <div className="flex flex-col md:flex-row justify-between items-center gap-6">
        <div>
          <h3 className="text-2xl font-bold text-white">Ready to find your perfect match?</h3>
          <p className="text-green-100 mt-2">Browse our complete collection of adorable pets</p>
        </div>
        <Link
          href="/adopter/browse-pets"
          className="bg-white hover:bg-gray-100 text-[#22c55e] font-bold px-8 py-4 rounded-lg transition-all shadow-md hover:shadow-lg whitespace-nowrap"
        >
          Browse All Pets
        </Link>
      </div>
    </div>
  );
}
