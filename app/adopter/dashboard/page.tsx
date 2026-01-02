import RecommendedPets from '@/app/components/adopter/RecommendedPets';
import ApplicationsTable from '@/app/components/adopter/ApplicationsTable';
import BrowseAllCTA from '@/app/components/adopter/BrowseAllCTA';

export default function AdopterDashboard() {
  const recommendedPets = [
    {
      id: 1,
      name: 'Buddy',
      breed: 'Golden Retriever',
      age: '2 years old',
      image: '/Depth 7, Frame 0.png',
      match: '95%',
      status: 'Available',
      description: 'Buddy is a friendly and energetic Golden Retriever who loves playing fetch and swimming. Perfect for active families who can provide lots of exercise and outdoor activities.',
    },
    {
      id: 2,
      name: 'Cleo',
      breed: 'Siamese Cat',
      age: '1 year old',
      image: '/Depth 7, Frame 0 (1).png',
      match: '92%',
      status: 'Available',
      description: 'Cleo is a vocal and affectionate Siamese cat with striking blue eyes. She loves attention and will follow you around the house, making her a wonderful companion.',
    },
    {
      id: 3,
      name: 'Max',
      breed: 'Beagle',
      age: '3 years old',
      image: '/Depth 7, Frame 0 (2).png',
      match: '88%',
      status: 'Available',
      description: 'Max is a curious and playful Beagle with an excellent nose for adventure. He enjoys daily walks and is great with families looking for a medium-sized, friendly companion.',
    },
    {
      id: 4,
      name: 'Whiskers',
      breed: 'Domestic Shorthair',
      age: '4 months old',
      image: '/Depth 7, Frame 0 (3).png',
      match: '85%',
      status: 'Available',
      description: 'Whiskers is a young, energetic tabby kitten with a playful personality. Full of kitten energy and affection, perfect for someone looking for a fun-loving feline friend.',
    },
  ];

  const myApplications = [
    {
      id: 1,
      petImage: '/Depth 7, Frame 0.png',
      name: 'Buddy',
      breed: 'Golden Retriever',
      status: 'Pending',
      statusColor: 'text-yellow-700',
      statusBg: 'bg-yellow-100',
      nextSteps: 'Waiting for shelter review',
      submittedDate: 'Jan 15, 2024',
    },
    {
      id: 2,
      petImage: '/Depth 7, Frame 0 (1).png',
      name: 'Cleo',
      breed: 'Siamese Cat',
      status: 'Approved',
      statusColor: 'text-[#22c55e]',
      statusBg: 'bg-green-50',
      nextSteps: 'Schedule adoption appointment',
      submittedDate: 'Jan 10, 2024',
    },
    {
      id: 3,
      petImage: '/Depth 7, Frame 0 (2).png',
      name: 'Max',
      breed: 'Beagle',
      status: 'Rejected',
      statusColor: 'text-red-600',
      statusBg: 'bg-red-50',
      nextSteps: 'Explore other pets',
      submittedDate: 'Jan 5, 2024',
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white">
      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Recommended Pets Section */}
        <RecommendedPets pets={recommendedPets} />

        {/* Adoption Applications Section */}
        <ApplicationsTable applications={myApplications} />

        {/* CTA Section */}
        <BrowseAllCTA />
      </div>
    </div>
  );
}
