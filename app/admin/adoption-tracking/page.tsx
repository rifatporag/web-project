import Link from 'next/link';

export default function AdoptionTrackingPage() {
  const adoptionData = [
    {
      id: 1,
      petName: 'Max',
      breed: 'Golden Retriever',
      adoptedBy: 'John Doe',
      adoptionDate: '2024-01-15',
      status: 'Completed',
      followUpDue: '2024-02-15',
    },
    {
      id: 2,
      petName: 'Bella',
      breed: 'Persian Cat',
      adoptedBy: 'Jane Smith',
      adoptionDate: '2024-01-10',
      status: 'Completed',
      followUpDue: '2024-02-10',
    },
    {
      id: 3,
      petName: 'Charlie',
      breed: 'Labrador',
      adoptedBy: 'Bob Wilson',
      adoptionDate: '2024-01-05',
      status: 'Completed',
      followUpDue: '2024-02-05',
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="flex justify-between items-center">
            <div>
              <Link href="/admin/dashboard" className="text-gray-600 hover:text-gray-900 mb-4 inline-block">
                ← Back
              </Link>
              <h1 className="text-3xl font-bold text-gray-900">Adoption Tracking</h1>
              <p className="mt-2 text-gray-600">Monitor and track all pet adoptions</p>
            </div>
          </div>
        </div>
      </div>

      {/* Quick Stats */}
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <div>
              <p className="text-gray-600 text-sm">Total Adoptions</p>
              <p className="text-3xl font-bold text-gray-900 mt-2">47</p>
            </div>
            <div>
              <p className="text-gray-600 text-sm">This Month</p>
              <p className="text-3xl font-bold text-green-600 mt-2">8</p>
            </div>
            <div>
              <p className="text-gray-600 text-sm">Pending Follow-ups</p>
              <p className="text-3xl font-bold text-yellow-600 mt-2">12</p>
            </div>
            <div>
              <p className="text-gray-600 text-sm">Success Rate</p>
              <p className="text-3xl font-bold text-blue-600 mt-2">94%</p>
            </div>
          </div>
        </div>
      </div>

      {/* Filters */}
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex gap-4 items-center">
            <input
              type="text"
              placeholder="Search by pet or adopter name..."
              className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
            />
            <select className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500">
              <option>All Months</option>
              <option>January 2024</option>
              <option>February 2024</option>
              <option>March 2024</option>
            </select>
          </div>
        </div>
      </div>

      {/* Adoption Records Table */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="overflow-x-auto bg-white rounded-lg shadow-md">
          <table className="w-full">
            <thead className="bg-gray-100 border-b border-gray-200">
              <tr>
                <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">Pet</th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">Breed</th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">Adopted By</th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">Date</th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">Status</th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">Follow-up</th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">Action</th>
              </tr>
            </thead>
            <tbody>
              {adoptionData.map((adoption) => (
                <tr key={adoption.id} className="border-b border-gray-200 hover:bg-gray-50 transition-colors">
                  <td className="px-6 py-4 font-semibold text-gray-900">{adoption.petName}</td>
                  <td className="px-6 py-4 text-gray-600">{adoption.breed}</td>
                  <td className="px-6 py-4 text-gray-900">{adoption.adoptedBy}</td>
                  <td className="px-6 py-4 text-gray-600">{adoption.adoptionDate}</td>
                  <td className="px-6 py-4">
                    <span className="inline-block bg-green-100 text-green-800 text-sm font-semibold px-3 py-1 rounded-full">
                      {adoption.status}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <div>
                      <p className="text-sm text-gray-900 font-medium">Due: {adoption.followUpDue}</p>
                      <p className="text-xs text-gray-600">30-day checkup</p>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex gap-2">
                      <Link
                        href={`/admin/adoption-details/${adoption.id}`}
                        className="text-green-600 hover:text-green-700 font-semibold text-sm"
                      >
                        View
                      </Link>
                      <button className="text-blue-600 hover:text-blue-700 font-semibold text-sm">
                        Follow-up
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Export */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex justify-end gap-4">
        <button className="border border-gray-300 hover:border-gray-400 text-gray-900 font-semibold px-6 py-3 rounded-lg transition-colors">
          Download Report
        </button>
        <button className="bg-[#22c55e] hover:bg-[#16a34a] text-white font-semibold px-6 py-3 rounded-lg transition-colors">
          Export to PDF
        </button>
      </div>
    </div>
  );
}
