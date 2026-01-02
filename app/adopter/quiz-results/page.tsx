import Link from 'next/link';

export default function QuizResultsPage() {
  const recommendations = [
    {
      id: 1,
      name: 'Golden Retriever',
      matchScore: 95,
      reason: 'Perfect match for your lifestyle and activity level',
      image: '/pets/golden-retriever.jpg',
    },
    {
      id: 2,
      name: 'Labrador Retriever',
      matchScore: 92,
      reason: 'Great with families and very energetic',
      image: '/pets/labrador.jpg',
    },
    {
      id: 3,
      name: 'Beagle',
      matchScore: 88,
      reason: 'Good size match with your preferences',
      image: '/pets/beagle.jpg',
    },
    {
      id: 4,
      name: 'Border Collie',
      matchScore: 85,
      reason: 'Ideal for active individuals',
      image: '/pets/border-collie.jpg',
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="text-center">
            <h1 className="text-3xl font-bold text-gray-900">Your Pet Matches</h1>
            <p className="mt-2 text-gray-600">
              Based on your quiz results, here are the best pet matches for you
            </p>
          </div>

          {/* Action Buttons */}
          <div className="mt-6 flex justify-center gap-4">
            <Link
              href="/adopter/pet-quiz"
              className="border border-gray-300 hover:border-gray-400 text-gray-900 font-semibold px-6 py-2 rounded-lg transition-colors"
            >
              Retake Quiz
            </Link>
            <Link
              href="/adopter/browse-pets"
              className="bg-[#22c55e] hover:bg-[#16a34a] text-white font-semibold px-6 py-2 rounded-lg transition-colors"
            >
              Browse All Pets
            </Link>
          </div>
        </div>
      </div>

      {/* Recommendations */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="space-y-6">
          {recommendations.map((pet) => (
            <div key={pet.id} className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow">
              <div className="flex flex-col md:flex-row">
                {/* Image */}
                <div className="md:w-1/3 h-48 md:h-auto bg-gray-300 flex items-center justify-center">
                  <img src={pet.image} alt={pet.name} className="w-full h-full object-cover" />
                </div>

                {/* Content */}
                <div className="md:w-2/3 p-8 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between">
                      <h3 className="text-2xl font-bold text-gray-900">{pet.name}</h3>
                      <div className="text-right">
                        <div className="text-3xl font-bold text-[#22c55e]">{pet.matchScore}%</div>
                        <p className="text-gray-600 text-sm">Match Score</p>
                      </div>
                    </div>

                    {/* Progress Bar */}
                    <div className="mt-4 w-full bg-gray-200 rounded-full h-2">
                      <div
                        className="bg-[#22c55e] h-2 rounded-full transition-all"
                        style={{ width: `${pet.matchScore}%` }}
                      ></div>
                    </div>

                    <p className="mt-4 text-gray-600">{pet.reason}</p>
                  </div>

                  {/* Buttons */}
                  <div className="mt-6 flex gap-4">
                    <Link
                      href="/adopter/browse-pets"
                      className="flex-1 border border-gray-300 hover:border-gray-400 text-gray-900 font-semibold py-2 rounded-lg text-center transition-colors"
                    >
                      View Similar Pets
                    </Link>
                    <Link
                      href="/adopter/adoption-application"
                      className="flex-1 bg-[#22c55e] hover:bg-[#16a34a] text-white font-semibold py-2 rounded-lg text-center transition-colors"
                    >
                      Learn More
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
