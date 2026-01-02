import Link from 'next/link';

export default function ManageApplicationsPage() {
  const applications = [
    {
      id: 1,
      applicantName: 'John Doe',
      petName: 'Max',
      status: 'Pending',
      submittedDate: '2024-01-15',
      email: 'john@example.com',
    },
    {
      id: 2,
      applicantName: 'Jane Smith',
      petName: 'Bella',
      status: 'Approved',
      submittedDate: '2024-01-10',
      email: 'jane@example.com',
    },
    {
      id: 3,
      applicantName: 'Bob Wilson',
      petName: 'Charlie',
      status: 'Rejected',
      submittedDate: '2024-01-05',
      email: 'bob@example.com',
    },
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Pending':
        return 'bg-yellow-100 text-yellow-800';
      case 'Approved':
        return 'bg-green-100 text-green-800';
      case 'Rejected':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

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
              <h1 className="text-3xl font-bold text-gray-900">Adoption Applications</h1>
              <p className="mt-2 text-gray-600">Review and manage adoption applications</p>
            </div>
          </div>
        </div>
      </div>

      {/* Filter Tabs */}
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex gap-8">
            <button className="py-4 border-b-2 border-green-500 text-green-600 font-semibold">
              All Applications (3)
            </button>
            <button className="py-4 border-b-2 border-transparent text-gray-600 hover:text-gray-900 font-semibold">
              Pending (1)
            </button>
            <button className="py-4 border-b-2 border-transparent text-gray-600 hover:text-gray-900 font-semibold">
              Approved (1)
            </button>
            <button className="py-4 border-b-2 border-transparent text-gray-600 hover:text-gray-900 font-semibold">
              Rejected (1)
            </button>
          </div>
        </div>
      </div>

      {/* Applications Table */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="overflow-x-auto">
          <table className="w-full bg-white rounded-lg shadow-md">
            <thead className="bg-gray-100 border-b border-gray-200">
              <tr>
                <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">Applicant</th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">Pet</th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">Submitted</th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">Status</th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">Action</th>
              </tr>
            </thead>
            <tbody>
              {applications.map((app) => (
                <tr key={app.id} className="border-b border-gray-200 hover:bg-gray-50 transition-colors">
                  <td className="px-6 py-4">
                    <div>
                      <p className="font-semibold text-gray-900">{app.applicantName}</p>
                      <p className="text-sm text-gray-600">{app.email}</p>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-gray-900">{app.petName}</td>
                  <td className="px-6 py-4 text-gray-600">{app.submittedDate}</td>
                  <td className="px-6 py-4">
                    <span className={`inline-block px-3 py-1 rounded-full text-sm font-semibold ${getStatusColor(app.status)}`}>
                      {app.status}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex gap-2">
                      <Link
                        href={`/staff/view-application/${app.id}`}
                        className="text-green-600 hover:text-green-700 font-semibold text-sm"
                      >
                        Review
                      </Link>
                      {app.status === 'Pending' && (
                        <>
                          <button className="text-green-600 hover:text-green-700 font-semibold text-sm">
                            Approve
                          </button>
                          <button className="text-red-600 hover:text-red-700 font-semibold text-sm">
                            Reject
                          </button>
                        </>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
