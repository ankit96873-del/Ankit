
import React from 'react';
import { MOCK_BOOKINGS } from '../constants';
import Button from '../components/Button';

const AdminPage: React.FC = () => {
  const getStatusColor = (status: 'Confirmed' | 'Pending' | 'Completed') => {
    switch (status) {
      case 'Confirmed': return 'bg-blue-500/20 text-blue-300';
      case 'Pending': return 'bg-yellow-500/20 text-yellow-300';
      case 'Completed': return 'bg-green-500/20 text-green-300';
    }
  };
  
  const handleActionClick = (action: string) => {
    alert(`Action: ${action}. This is a demo and no changes will be saved.`);
  };

  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row justify-between items-center gap-4">
        <div>
            <h1 className="text-4xl font-bold font-serif text-amber-400">Admin Dashboard</h1>
            <p className="mt-2 text-lg text-gray-300">Manage bookings and services.</p>
        </div>
        <div className="flex gap-2">
            <Button variant="secondary" onClick={() => handleActionClick('Add/Delete Hairstyles')}>Manage Hairstyles</Button>
            <Button variant="secondary" onClick={() => handleActionClick('Update Services')}>Manage Services</Button>
        </div>
      </div>
      
      {/* Bookings Table */}
      <div className="bg-gray-800 p-6 rounded-lg shadow-lg">
        <h2 className="text-2xl font-semibold mb-4 text-amber-400">Recent Bookings</h2>
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-700">
            <thead className="bg-gray-700/50">
              <tr>
                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">Name</th>
                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">Contact</th>
                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">Service</th>
                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">Time</th>
                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">Status</th>
              </tr>
            </thead>
            <tbody className="bg-gray-800 divide-y divide-gray-700">
              {MOCK_BOOKINGS.map((booking) => (
                <tr key={booking.id}>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-white">{booking.name}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-300">{booking.mobile}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-300">{booking.service}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-300">{booking.time}</td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${getStatusColor(booking.status)}`}>
                      {booking.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default AdminPage;
