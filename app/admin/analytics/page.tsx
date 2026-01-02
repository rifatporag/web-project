import Link from 'next/link';

export default function AnalyticsPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <Link href="/admin/dashboard" className="text-gray-600 hover:text-gray-900 mb-4 inline-block">
            ← Back
          </Link>
          <h1 className="text-3xl font-bold text-gray-900">Shelter Analytics</h1>
          <p className="mt-2 text-gray-600">View comprehensive shelter statistics and insights</p>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <div className="bg-white rounded-lg shadow-md p-6">
            <p className="text-gray-600 text-sm">Total Pets</p>
            <p className="text-4xl font-bold text-gray-900 mt-2">45</p>
            <p className="text-green-600 text-sm mt-2">+5 this month</p>
          </div>
          <div className="bg-white rounded-lg shadow-md p-6">
            <p className="text-gray-600 text-sm">Available for Adoption</p>
            <p className="text-4xl font-bold text-gray-900 mt-2">28</p>
            <p className="text-green-600 text-sm mt-2">62% adoption rate</p>
          </div>
          <div className="bg-white rounded-lg shadow-md p-6">
            <p className="text-gray-600 text-sm">Pending Applications</p>
            <p className="text-4xl font-bold text-gray-900 mt-2">12</p>
            <p className="text-yellow-600 text-sm mt-2">Average 5 days to review</p>
          </div>
          <div className="bg-white rounded-lg shadow-md p-6">
            <p className="text-gray-600 text-sm">Adopted This Month</p>
            <p className="text-4xl font-bold text-gray-900 mt-2">8</p>
            <p className="text-green-600 text-sm mt-2">↑ 60% from last month</p>
          </div>
        </div>

        {/* Charts Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Adoptions Per Month Chart */}
          <div className="bg-white rounded-lg shadow-md p-6">
            <h3 className="text-lg font-bold text-gray-900 mb-6">Adoptions Per Month</h3>
            <div className="space-y-4">
              {[
                { month: 'January', adoptions: 8, percentage: 80 },
                { month: 'February', adoptions: 5, percentage: 50 },
                { month: 'March', adoptions: 12, percentage: 100 },
                { month: 'April', adoptions: 10, percentage: 85 },
                { month: 'May', adoptions: 9, percentage: 75 },
                { month: 'June', adoptions: 15, percentage: 120 },
              ].map((data) => (
                <div key={data.month}>
                  <div className="flex justify-between mb-1">
                    <span className="text-sm font-medium text-gray-700">{data.month}</span>
                    <span className="text-sm font-semibold text-gray-900">{data.adoptions}</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div
                      className="bg-[#22c55e] h-2 rounded-full transition-all"
                      style={{ width: `${data.percentage}%` }}
                    ></div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Pet Types Distribution */}
          <div className="bg-white rounded-lg shadow-md p-6">
            <h3 className="text-lg font-bold text-gray-900 mb-6">Pets by Type</h3>
            <div className="space-y-4">
              {[
                { type: 'Dogs', count: 28, color: 'bg-blue-500' },
                { type: 'Cats', count: 12, color: 'bg-purple-500' },
                { type: 'Rabbits', count: 3, color: 'bg-pink-500' },
                { type: 'Birds', count: 2, color: 'bg-yellow-500' },
              ].map((pet) => (
                <div key={pet.type}>
                  <div className="flex justify-between mb-1">
                    <span className="text-sm font-medium text-gray-700">{pet.type}</span>
                    <span className="text-sm font-semibold text-gray-900">{pet.count}</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div
                      className={`${pet.color} h-2 rounded-full transition-all`}
                      style={{ width: `${(pet.count / 45) * 100}%` }}
                    ></div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Application Stats */}
        <div className="bg-white rounded-lg shadow-md p-6 mt-8">
          <h3 className="text-lg font-bold text-gray-900 mb-6">Application Statistics</h3>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <div>
              <p className="text-gray-600 text-sm">Total Applications</p>
              <p className="text-3xl font-bold text-gray-900 mt-2">47</p>
            </div>
            <div>
              <p className="text-gray-600 text-sm">Approved</p>
              <p className="text-3xl font-bold text-green-600 mt-2">28</p>
              <p className="text-gray-600 text-xs mt-1">59.6%</p>
            </div>
            <div>
              <p className="text-gray-600 text-sm">Pending</p>
              <p className="text-3xl font-bold text-yellow-600 mt-2">12</p>
              <p className="text-gray-600 text-xs mt-1">25.5%</p>
            </div>
            <div>
              <p className="text-gray-600 text-sm">Rejected</p>
              <p className="text-3xl font-bold text-red-600 mt-2">7</p>
              <p className="text-gray-600 text-xs mt-1">14.9%</p>
            </div>
          </div>
        </div>

        {/* Export Button */}
        <div className="mt-8 flex justify-end gap-4">
          <button className="border border-gray-300 hover:border-gray-400 text-gray-900 font-semibold px-6 py-3 rounded-lg transition-colors">
            Download Report
          </button>
          <button className="bg-[#22c55e] hover:bg-[#16a34a] text-white font-semibold px-6 py-3 rounded-lg transition-colors">
            Export to CSV
          </button>
        </div>
      </div>
    </div>
  );
}
