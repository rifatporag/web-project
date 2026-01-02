import Link from 'next/link';
import Image from 'next/image';

interface Application {
  id: number;
  petImage: string;
  name: string;
  breed: string;
  status: string;
  statusColor: string;
  statusBg: string;
  nextSteps: string;
  submittedDate: string;
}

interface ApplicationsTableProps {
  applications: Application[];
}

export default function ApplicationsTable({ applications }: ApplicationsTableProps) {
  return (
    <div className="mb-16">
      <div className="flex justify-between items-center mb-8">
        <div>
          <h2 className="text-3xl font-bold text-gray-900">Adoption Applications</h2>
          <p className="text-gray-600 mt-2">Track the status of your applications</p>
        </div>
        <Link
          href="/adopter/adoption-application"
          className="bg-[#22c55e] hover:bg-[#16a34a] text-white font-semibold px-6 py-3 rounded-lg transition-all shadow-md hover:shadow-lg text-sm"
        >
          + New Application
        </Link>
      </div>

      {/* Applications Table */}
      <div className="bg-white rounded-xl shadow-md overflow-hidden border border-gray-100">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="bg-gradient-to-r from-gray-50 to-gray-100 border-b border-gray-200">
                <th className="px-6 py-4 text-left text-sm font-bold text-gray-900">Pet</th>
                <th className="px-6 py-4 text-left text-sm font-bold text-gray-900">Applied Date</th>
                <th className="px-6 py-4 text-left text-sm font-bold text-gray-900">Status</th>
                <th className="px-6 py-4 text-left text-sm font-bold text-gray-900">Next Steps</th>
                <th className="px-6 py-4 text-center text-sm font-bold text-gray-900">Action</th>
              </tr>
            </thead>
            <tbody>
              {applications.map((app, index) => (
                <tr
                  key={app.id}
                  className={`border-b border-gray-100 hover:bg-gray-50 transition-colors ${
                    index === applications.length - 1 ? 'border-b-0' : ''
                  }`}
                >
                  <td className="px-6 py-5">
                    <div className="flex items-center gap-4">
                      <div className="relative w-16 h-16 rounded-lg overflow-hidden shadow-sm flex-shrink-0">
                        <Image
                          src={app.petImage}
                          alt={app.name}
                          fill
                          className="object-cover"
                        />
                      </div>
                      <div>
                        <p className="font-bold text-gray-900">{app.name}</p>
                        <p className="text-sm text-gray-600">{app.breed}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-5">
                    <p className="text-sm text-gray-700">{app.submittedDate}</p>
                  </td>
                  <td className="px-6 py-5">
                    <span
                      className={`inline-block px-3 py-1.5 rounded-full text-sm font-bold ${app.statusColor} ${app.statusBg}`}
                    >
                      {app.status}
                    </span>
                  </td>
                  <td className="px-6 py-5">
                    <p className="text-sm text-gray-700">{app.nextSteps}</p>
                  </td>
                  <td className="px-6 py-5 text-center">
                    <Link
                      href={`/adopter/application-details/${app.id}`}
                      className="inline-block bg-gray-100 hover:bg-gray-200 text-gray-900 font-semibold px-4 py-2 rounded-lg transition-all text-sm"
                    >
                      View Details
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Empty State */}
      {applications.length === 0 && (
        <div className="bg-white rounded-xl shadow-md p-12 text-center">
          <div className="text-6xl mb-4">📝</div>
          <h3 className="text-xl font-bold text-gray-900 mb-2">No Applications Yet</h3>
          <p className="text-gray-600 mb-6">Start your adoption journey by applying for a pet</p>
          <Link
            href="/adopter/browse-pets"
            className="inline-block bg-[#22c55e] hover:bg-[#16a34a] text-white font-semibold px-8 py-3 rounded-lg transition-all shadow-md hover:shadow-lg"
          >
            Browse Pets
          </Link>
        </div>
      )}
    </div>
  );
}
