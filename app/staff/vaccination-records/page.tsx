import Link from 'next/link';

export default function VaccinationRecordsPage() {
  const petRecords = [
    {
      id: 1,
      name: 'Max',
      type: 'Dog',
      lastCheckup: '2024-01-10',
      vaccinations: ['Rabies', 'DHPP', 'Bordetella'],
      nextDue: '2025-01-10',
      notes: 'Healthy, no issues',
    },
    {
      id: 2,
      name: 'Bella',
      type: 'Cat',
      lastCheckup: '2023-12-20',
      vaccinations: ['Rabies', 'FVRCP'],
      nextDue: '2024-12-20',
      notes: 'Slight dental issues, monitor',
    },
    {
      id: 3,
      name: 'Charlie',
      type: 'Dog',
      lastCheckup: '2024-01-05',
      vaccinations: ['Rabies', 'DHPP', 'Leptospirosis'],
      nextDue: '2025-01-05',
      notes: 'Good health condition',
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="flex justify-between items-center">
            <div>
              <Link href="/staff/dashboard" className="text-gray-600 hover:text-gray-900 mb-4 inline-block">
                ← Back
              </Link>
              <h1 className="text-3xl font-bold text-gray-900">Vaccination Records</h1>
              <p className="mt-2 text-gray-600">Track and manage pet health records</p>
            </div>
            <Link
              href="/staff/add-vaccination"
              className="bg-[#22c55e] hover:bg-[#16a34a] text-white font-semibold px-6 py-3 rounded-lg transition-colors"
            >
              + Add Record
            </Link>
          </div>
        </div>
      </div>

      {/* Records Grid */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 gap-6">
          {petRecords.map((record) => (
            <div key={record.id} className="bg-white rounded-lg shadow-md p-6">
              {/* Pet Header */}
              <div className="flex justify-between items-start mb-6 pb-6 border-b border-gray-200">
                <div>
                  <h3 className="text-xl font-bold text-gray-900">{record.name}</h3>
                  <p className="text-gray-600">{record.type}</p>
                </div>
                <Link
                  href={`/staff/edit-vaccination/${record.id}`}
                  className="text-green-600 hover:text-green-700 font-semibold"
                >
                  Edit
                </Link>
              </div>

              {/* Health Info */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
                <div>
                  <p className="text-sm text-gray-600">Last Checkup</p>
                  <p className="text-lg font-semibold text-gray-900">{record.lastCheckup}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-600">Next Due</p>
                  <p className="text-lg font-semibold text-gray-900">{record.nextDue}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-600">Status</p>
                  <p className="text-lg font-semibold text-green-600">Up to Date</p>
                </div>
              </div>

              {/* Vaccinations */}
              <div className="mb-6">
                <h4 className="font-semibold text-gray-900 mb-3">Current Vaccinations</h4>
                <div className="flex flex-wrap gap-2">
                  {record.vaccinations.map((vaccine) => (
                    <span
                      key={vaccine}
                      className="bg-green-100 text-green-800 text-sm font-semibold px-3 py-1 rounded-full"
                    >
                      {vaccine}
                    </span>
                  ))}
                </div>
              </div>

              {/* Notes */}
              <div>
                <h4 className="font-semibold text-gray-900 mb-2">Health Notes</h4>
                <p className="text-gray-600">{record.notes}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
