import Link from 'next/link';
import FlipPetCard from '@/app/components/FlipPetCard';

interface Pet {
  id: number;
  name: string;
  breed: string;
  age: string;
  image: string;
  match: string;
  status: string;
  description: string;
}

interface RecommendedPetsProps {
  pets: Pet[];
}

export default function RecommendedPets({ pets }: RecommendedPetsProps) {
  return (
    <div className="mb-16">
      <div className="flex justify-between items-center mb-10">
        <div>
          <h2 className="text-3xl font-bold text-gray-900">Perfect Matches For You</h2>
          <p className="text-gray-600 mt-2">Recommended based on your personality quiz results</p>
        </div>
        <Link
          href="/adopter/pet-quiz"
          className="bg-gray-100 hover:bg-gray-200 text-gray-900 font-semibold px-5 py-2.5 rounded-lg transition-all inline-flex items-center gap-2 text-sm"
        >
          Retake Quiz
        </Link>
      </div>

      {/* Pet Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {pets.map((pet) => (
          <FlipPetCard key={pet.id} {...pet} />
        ))}
      </div>
    </div>
  );
}
