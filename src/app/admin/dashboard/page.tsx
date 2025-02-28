'use client';

import { useRouter } from 'next/navigation';
import { Clock, CheckCircle, XCircle, BarChart2 } from 'lucide-react';

export default function AdminDashboard() {
  const router = useRouter();

  // Mock data - replace with real data later
  const mockRequests = [
    { name: 'John Doe', email: 'Johndoe@gmail.com', status: 'Verified' },
    { name: 'Avery Dillon', email: 'Averydillon@yahoo.com', status: 'Pending' },
    { name: 'Matthew King', email: 'Matthewking@protonmail.com', status: 'Rejected' },
    { name: 'John Doe', email: 'Johndoe@gmail.com', status: 'Verified' },
  ];

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'Verified':
        return <CheckCircle className="w-6 h-6 text-green-500" />;
      case 'Pending':
        return <Clock className="w-6 h-6 text-yellow-500" />;
      case 'Rejected':
        return <XCircle className="w-6 h-6 text-red-500" />;
      default:
        return null;
    }
  };

  return (
    <main className="min-h-screen p-6 bg-gray-50">
      <div className="max-w-4xl mx-auto">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-3xl font-bold text-blue-600">Dashboard</h1>
          <button
            onClick={() => router.push('/admin/new-request')}
            className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 flex items-center"
          >
            + New Request
          </button>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          <div className="bg-white p-4 rounded-lg border flex justify-between items-center">
            <div>
              <h3 className="text-lg font-semibold">Active Requests</h3>
              <p className="text-2xl text-blue-600 font-bold">12</p>
            </div>
            <BarChart2 className="w-6 h-6 text-blue-600" />
          </div>

          <div className="bg-white p-4 rounded-lg border flex justify-between items-center">
            <div>
              <h3 className="text-lg font-semibold">Pending Verification</h3>
              <p className="text-2xl text-yellow-500 font-bold">5</p>
            </div>
            <Clock className="w-6 h-6 text-yellow-500" />
          </div>

          <div className="bg-white p-4 rounded-lg border flex justify-between items-center">
            <div>
              <h3 className="text-lg font-semibold">Successfully Verified</h3>
              <p className="text-2xl text-green-500 font-bold">8</p>
            </div>
            <CheckCircle className="w-6 h-6 text-green-500" />
          </div>

          <div className="bg-white p-4 rounded-lg border flex justify-between items-center">
            <div>
              <h3 className="text-lg font-semibold">Requirements not met</h3>
              <p className="text-2xl text-red-500 font-bold">2</p>
            </div>
            <XCircle className="w-6 h-6 text-red-500" />
          </div>
        </div>

        {/* Recent Verification Requests */}
        <div className="bg-white rounded-lg border p-6">
          <h2 className="text-xl font-semibold mb-4">Recent Verification Requests</h2>
          <div className="space-y-4">
            {mockRequests.map((request, index) => (
              <div 
                key={index}
                className="flex justify-between items-center py-3 border-b last:border-0"
              >
                <div>
                  <h3 className="font-semibold">{request.name}</h3>
                  <p className="text-gray-600">{request.email}</p>
                </div>
                <div className="flex items-center gap-2">
                  <span className={`
                    ${request.status === 'Verified' && 'text-green-500'}
                    ${request.status === 'Pending' && 'text-yellow-500'}
                    ${request.status === 'Rejected' && 'text-red-500'}
                  `}>
                    {request.status}
                  </span>
                  {getStatusIcon(request.status)}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </main>
  );
}