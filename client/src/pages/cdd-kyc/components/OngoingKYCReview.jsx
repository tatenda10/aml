import React, { useState } from 'react';

const OngoingKYCReview = () => {
  const [filterRisk, setFilterRisk] = useState('all');

  const customers = [
    {
      id: 'CUST001',
      name: 'John Doe',
      riskLevel: 'low',
      lastReview: '2024-10-15',
      nextReview: '2025-10-15',
      status: 'current',
      daysUntilReview: 353,
    },
    {
      id: 'CUST002',
      name: 'Jane Smith',
      riskLevel: 'medium',
      lastReview: '2024-09-01',
      nextReview: '2025-03-01',
      status: 'due_soon',
      daysUntilReview: 125,
    },
    {
      id: 'CUST003',
      name: 'ABC Corporation',
      riskLevel: 'high',
      lastReview: '2024-07-15',
      nextReview: '2024-10-15',
      status: 'overdue',
      daysUntilReview: -12,
    },
  ];

  const filteredCustomers = filterRisk === 'all' 
    ? customers 
    : customers.filter(c => c.riskLevel === filterRisk);

  const getStatusBadge = (status) => {
    const styles = {
      current: 'bg-green-100 text-green-800',
      due_soon: 'bg-yellow-100 text-yellow-800',
      overdue: 'bg-red-100 text-red-800',
    };
    const labels = {
      current: 'Current',
      due_soon: 'Due Soon',
      overdue: 'Overdue',
    };
    return (
      <span className={`px-2 py-1 rounded text-xs font-medium ${styles[status]}`}>
        {labels[status]}
      </span>
    );
  };

  const getRiskBadge = (risk) => {
    const styles = {
      low: 'bg-green-100 text-green-800',
      medium: 'bg-yellow-100 text-yellow-800',
      high: 'bg-red-100 text-red-800',
    };
    return (
      <span className={`px-2 py-1 rounded text-xs font-medium ${styles[risk]}`}>
        {risk.charAt(0).toUpperCase() + risk.slice(1)}
      </span>
    );
  };

  return (
    <div>
      <h2 className="text-lg font-semibold text-gray-800 mb-3">Ongoing KYC Review</h2>
      
      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-2 mb-3">
        <div className="bg-green-50 p-2 border border-green-200">
          <p className="text-xs text-gray-600 mb-0.5">Current</p>
          <p className="text-lg font-bold text-green-600">
            {customers.filter(c => c.status === 'current').length}
          </p>
        </div>
        
        <div className="bg-yellow-50 p-2 border border-yellow-200">
          <p className="text-xs text-gray-600 mb-0.5">Due Soon</p>
          <p className="text-lg font-bold text-yellow-600">
            {customers.filter(c => c.status === 'due_soon').length}
          </p>
        </div>
        
        <div className="bg-red-50 p-2 border border-red-200">
          <p className="text-xs text-gray-600 mb-0.5">Overdue</p>
          <p className="text-lg font-bold text-red-600">
            {customers.filter(c => c.status === 'overdue').length}
          </p>
        </div>
        
        <div className="bg-blue-50 p-2 border border-blue-200">
          <p className="text-xs text-gray-600 mb-0.5">Total Customers</p>
          <p className="text-lg font-bold text-blue-600">{customers.length}</p>
        </div>
      </div>

      {/* Filters */}
      <div className="bg-white shadow-md p-2 mb-3">
        <div className="flex items-center space-x-2">
          <label className="text-xs font-medium text-gray-700">Filter by Risk Level:</label>
          <select
            value={filterRisk}
            onChange={(e) => setFilterRisk(e.target.value)}
            className="px-2 py-1.5 text-xs border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          >
            <option value="all">All Risk Levels</option>
            <option value="low">Low Risk</option>
            <option value="medium">Medium Risk</option>
            <option value="high">High Risk</option>
          </select>
        </div>
      </div>

      {/* Customer Review List */}
      <div className="bg-white border border-gray-200 overflow-hidden">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-3 py-2 text-left text-xs font-medium text-gray-500 uppercase">
                Customer ID
              </th>
              <th className="px-3 py-2 text-left text-xs font-medium text-gray-500 uppercase">
                Name
              </th>
              <th className="px-3 py-2 text-left text-xs font-medium text-gray-500 uppercase">
                Risk Level
              </th>
              <th className="px-3 py-2 text-left text-xs font-medium text-gray-500 uppercase">
                Last Review
              </th>
              <th className="px-3 py-2 text-left text-xs font-medium text-gray-500 uppercase">
                Next Review
              </th>
              <th className="px-3 py-2 text-left text-xs font-medium text-gray-500 uppercase">
                Status
              </th>
              <th className="px-3 py-2 text-left text-xs font-medium text-gray-500 uppercase">
                Actions
              </th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {filteredCustomers.map((customer) => (
              <tr key={customer.id} className="hover:bg-gray-50">
                <td className="px-3 py-2 whitespace-nowrap text-xs font-medium text-gray-900">
                  {customer.id}
                </td>
                <td className="px-3 py-2 whitespace-nowrap text-xs text-gray-900">
                  {customer.name}
                </td>
                <td className="px-3 py-2 whitespace-nowrap text-xs">
                  {getRiskBadge(customer.riskLevel)}
                </td>
                <td className="px-3 py-2 whitespace-nowrap text-xs text-gray-600">
                  {customer.lastReview}
                </td>
                <td className="px-3 py-2 whitespace-nowrap text-xs text-gray-600">
                  {customer.nextReview}
                  <span className="text-xs text-gray-500 ml-1">
                    ({customer.daysUntilReview > 0 ? `${customer.daysUntilReview} days` : `${Math.abs(customer.daysUntilReview)} days ago`})
                  </span>
                </td>
                <td className="px-3 py-2 whitespace-nowrap text-xs">
                  {getStatusBadge(customer.status)}
                </td>
                <td className="px-3 py-2 whitespace-nowrap text-xs space-x-1">
                  <button className="text-blue-600 hover:text-blue-800 font-medium">
                    Review
                  </button>
                  <button className="text-gray-600 hover:text-gray-800 font-medium">
                    View
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Review Schedule */}
      <div className="mt-4 bg-gray-50 p-3">
        <h3 className="text-sm font-medium text-gray-800 mb-2">KYC Review Schedule</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-2 text-xs">
          <div className="bg-white p-2 border border-gray-200">
            <div className="flex items-center justify-between mb-1">
              <span className="font-medium text-gray-700">Low Risk</span>
              <span className="px-1.5 py-0.5 bg-green-100 text-green-800 rounded text-xs">Annual</span>
            </div>
            <p className="text-gray-600">Review required every 12 months</p>
          </div>
          
          <div className="bg-white p-2 border border-gray-200">
            <div className="flex items-center justify-between mb-1">
              <span className="font-medium text-gray-700">Medium Risk</span>
              <span className="px-1.5 py-0.5 bg-yellow-100 text-yellow-800 rounded text-xs">Semi-Annual</span>
            </div>
            <p className="text-gray-600">Review required every 6 months</p>
          </div>
          
          <div className="bg-white p-2 border border-gray-200">
            <div className="flex items-center justify-between mb-1">
              <span className="font-medium text-gray-700">High Risk</span>
              <span className="px-1.5 py-0.5 bg-red-100 text-red-800 rounded text-xs">Quarterly</span>
            </div>
            <p className="text-gray-600">Review required every 3 months</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OngoingKYCReview;

