import Link from 'next/link';

export default function AdminDashboard() {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="flex justify-between items-center">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">Admin Dashboard</h1>
              <p className="mt-2 text-gray-600">View shelter analytics and manage adoptions</p>
            </div>
          </div>
        </div>
      </div>

      {/* Key Metrics */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <div className="bg-white rounded-lg shadow-md p-6">
            <p className="text-gray-600 text-sm">Total Pets</p>
            <p className="text-4xl font-bold text-gray-900 mt-2">45</p>
            <p className="text-green-600 text-sm mt-2">+5 this month</p>
          </div>
          <div className="bg-white rounded-lg shadow-md p-6">
            <p className="text-gray-600 text-sm">Total Adoptions</p>
            <p className="text-4xl font-bold text-gray-900 mt-2">47</p>
            <p className="text-green-600 text-sm mt-2">94% success rate</p>
          </div>
          <div className="bg-white rounded-lg shadow-md p-6">
            <p className="text-gray-600 text-sm">Active Applications</p>
            <p className="text-4xl font-bold text-gray-900 mt-2">12</p>
            <p className="text-yellow-600 text-sm mt-2">Awaiting approval</p>
          </div>
          <div className="bg-white rounded-lg shadow-md p-6">
            <p className="text-gray-600 text-sm">Shelter Capacity</p>
            <p className="text-4xl font-bold text-gray-900 mt-2">62%</p>
            <p className="text-blue-600 text-sm mt-2">28 of 45 available</p>
          </div>
        </div>

        {/* Main Controls */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-12">
          <Link
            href="/admin/analytics"
            className="bg-gradient-to-br from-green-50 to-blue-50 rounded-lg shadow-md p-8 hover:shadow-lg transition-shadow group border border-green-200"
          >
            <div className="text-5xl mb-4">📊</div>
            <h3 className="text-2xl font-bold text-gray-900 group-hover:text-green-600 transition-colors">
              Shelter Analytics
            </h3>
            <p className="text-gray-600 mt-2">View comprehensive shelter statistics and trends</p>
            <p className="text-sm text-green-600 mt-4 font-semibold">→ View Dashboard</p>
          </Link>

          <Link
            href="/admin/adoption-tracking"
            className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-lg shadow-md p-8 hover:shadow-lg transition-shadow group border border-purple-200"
          >
            <div className="text-5xl mb-4">📈</div>
            <h3 className="text-2xl font-bold text-gray-900 group-hover:text-green-600 transition-colors">
              Adoption Tracking
            </h3>
            <p className="text-gray-600 mt-2">Monitor all adoptions and track follow-ups</p>
            <p className="text-sm text-green-600 mt-4 font-semibold">→ View Tracking</p>
          </Link>

          <Link
            href="/admin/user-management"
            className="bg-gradient-to-br from-orange-50 to-red-50 rounded-lg shadow-md p-8 hover:shadow-lg transition-shadow group border border-orange-200"
          >
            <div className="text-5xl mb-4">👥</div>
            <h3 className="text-2xl font-bold text-gray-900 group-hover:text-green-600 transition-colors">
              User Management
            </h3>
            <p className="text-gray-600 mt-2">Manage staff and adopter accounts</p>
            <p className="text-sm text-green-600 mt-4 font-semibold">→ Manage Users</p>
          </Link>
        </div>

        {/* Monthly Overview */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
          {/* Adoption Trends */}
          <div className="bg-white rounded-lg shadow-md p-6">
            <h2 className="text-xl font-bold text-gray-900 mb-6">Adoptions Per Month</h2>
            <div className="space-y-4">
              {[
                { month: 'Jan', adoptions: 8 },
                { month: 'Feb', adoptions: 5 },
                { month: 'Mar', adoptions: 12 },
                { month: 'Apr', adoptions: 10 },
              ].map((data) => (
                <div key={data.month}>
                  <div className="flex justify-between mb-1">
                    <span className="text-sm font-medium text-gray-700">{data.month}</span>
                    <span className="text-sm font-semibold text-gray-900">{data.adoptions}</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div
                      className="bg-[#22c55e] h-2 rounded-full transition-all"
                      style={{ width: `${(data.adoptions / 12) * 100}%` }}
                    ></div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Pet Types */}
          <div className="bg-white rounded-lg shadow-md p-6">
            <h2 className="text-xl font-bold text-gray-900 mb-6">Pets by Type</h2>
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

        {/* Quick Actions */}
        <div className="bg-white rounded-lg shadow-md p-6">
          <h2 className="text-xl font-bold text-gray-900 mb-6">Quick Actions</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <button className="border border-gray-300 hover:border-gray-400 text-gray-900 font-semibold py-3 rounded-lg transition-colors">
              Generate Report
            </button>
            <button className="border border-gray-300 hover:border-gray-400 text-gray-900 font-semibold py-3 rounded-lg transition-colors">
              Send Bulk Email
            </button>
            <button className="bg-[#22c55e] hover:bg-[#16a34a] text-white font-semibold py-3 rounded-lg transition-colors">
              Download Analytics
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
