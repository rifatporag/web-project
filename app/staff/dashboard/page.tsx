import Link from 'next/link';

export default function StaffDashboard() {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="flex justify-between items-center">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">Shelter Staff Dashboard</h1>
              <p className="mt-2 text-gray-600">Manage pets and adoption applications</p>
            </div>
            <Link
              href="/staff/add-pet"
              className="bg-[#22c55e] hover:bg-[#16a34a] text-white font-semibold px-6 py-3 rounded-lg transition-colors"
            >
              + Add New Pet
            </Link>
          </div>
        </div>
      </div>

      {/* Stats */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <div className="bg-white rounded-lg shadow-md p-6">
            <p className="text-gray-600 text-sm">Total Pets</p>
            <p className="text-4xl font-bold text-gray-900 mt-2">45</p>
            <p className="text-green-600 text-sm mt-2">+5 this month</p>
          </div>
          <div className="bg-white rounded-lg shadow-md p-6">
            <p className="text-gray-600 text-sm">Pending Applications</p>
            <p className="text-4xl font-bold text-gray-900 mt-2">12</p>
            <p className="text-yellow-600 text-sm mt-2">Awaiting review</p>
          </div>
          <div className="bg-white rounded-lg shadow-md p-6">
            <p className="text-gray-600 text-sm">Adoptions This Month</p>
            <p className="text-4xl font-bold text-gray-900 mt-2">8</p>
            <p className="text-green-600 text-sm mt-2">↑ 60% from last month</p>
          </div>
          <div className="bg-white rounded-lg shadow-md p-6">
            <p className="text-gray-600 text-sm">Vaccination Due</p>
            <p className="text-4xl font-bold text-gray-900 mt-2">3</p>
            <p className="text-red-600 text-sm mt-2">Require attention</p>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
          <Link
            href="/staff/manage-applications"
            className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow group border-l-4 border-green-500"
          >
            <div className="flex justify-between items-start">
              <div>
                <h3 className="text-xl font-bold text-gray-900 group-hover:text-green-600 transition-colors">
                  Manage Applications
                </h3>
                <p className="text-gray-600 mt-2">Review and approve adoption applications</p>
                <p className="text-sm text-yellow-600 mt-3 font-semibold">12 pending reviews</p>
              </div>
              <span className="text-3xl">📋</span>
            </div>
          </Link>

          <Link
            href="/staff/vaccination-records"
            className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow group border-l-4 border-blue-500"
          >
            <div className="flex justify-between items-start">
              <div>
                <h3 className="text-xl font-bold text-gray-900 group-hover:text-green-600 transition-colors">
                  Vaccination Records
                </h3>
                <p className="text-gray-600 mt-2">Track and manage pet health records</p>
                <p className="text-sm text-red-600 mt-3 font-semibold">3 require attention</p>
              </div>
              <span className="text-3xl">💉</span>
            </div>
          </Link>

          <Link
            href="/staff/add-pet"
            className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow group border-l-4 border-purple-500"
          >
            <div className="flex justify-between items-start">
              <div>
                <h3 className="text-xl font-bold text-gray-900 group-hover:text-green-600 transition-colors">
                  Add New Pet
                </h3>
                <p className="text-gray-600 mt-2">Register a new pet for adoption</p>
              </div>
              <span className="text-3xl">➕</span>
            </div>
          </Link>

          <Link
            href="/staff/pet-list"
            className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow group border-l-4 border-orange-500"
          >
            <div className="flex justify-between items-start">
              <div>
                <h3 className="text-xl font-bold text-gray-900 group-hover:text-green-600 transition-colors">
                  All Pets
                </h3>
                <p className="text-gray-600 mt-2">View and edit pet profiles</p>
                <p className="text-sm text-green-600 mt-3 font-semibold">45 total pets</p>
              </div>
              <span className="text-3xl">🐾</span>
            </div>
          </Link>
        </div>

        {/* Recent Applications */}
        <div className="bg-white rounded-lg shadow-md p-6">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-2xl font-bold text-gray-900">Recent Applications</h2>
            <Link href="/staff/manage-applications" className="text-green-600 hover:text-green-700 font-semibold">
              View All
            </Link>
          </div>
          <div className="space-y-4">
            {[
              { applicant: 'John Doe', pet: 'Max', status: 'Pending', date: 'Jan 15' },
              { applicant: 'Jane Smith', pet: 'Bella', status: 'Pending', date: 'Jan 14' },
              { applicant: 'Bob Wilson', pet: 'Charlie', status: 'Pending', date: 'Jan 13' },
            ].map((app) => (
              <div key={app.applicant} className="flex justify-between items-center p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors">
                <div>
                  <p className="font-semibold text-gray-900">{app.applicant}</p>
                  <p className="text-sm text-gray-600">Applied for {app.pet}</p>
                </div>
                <div className="text-right">
                  <span className="inline-block bg-yellow-100 text-yellow-800 text-sm font-semibold px-3 py-1 rounded-full mb-2 block">
                    {app.status}
                  </span>
                  <p className="text-xs text-gray-600">{app.date}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
