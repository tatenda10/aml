import React, { useState } from 'react';

const BehavioralProfiling = () => {
  const [selectedCustomer, setSelectedCustomer] = useState(null);

  const customers = [
    {
      id: 'CUST001',
      name: 'Tendai Moyo',
      profile: {
        avgMonthlyDeposits: 5000,
        avgMonthlyWithdrawals: 4500,
        typicalTransactionAmount: 500,
        preferredChannels: ['ATM', 'Ecocash', 'CBZ Touch'],
        peakActivityHours: '9 AM - 5 PM',
        typicalCounterparties: 5,
      },
      anomalies: [
        {
          date: '2024-10-25',
          type: 'Large Deposit',
          description: 'Deposit of USD 15,000 exceeds normal pattern by 200% - Stanbic Bank',
          severity: 'high',
        },
      ],
    },
    {
      id: 'CUST002',
      name: 'Rudo Chihota',
      profile: {
        avgMonthlyDeposits: 3000,
        avgMonthlyWithdrawals: 2800,
        typicalTransactionAmount: 300,
        preferredChannels: ['Branch', 'Steward Bank App', 'Innbucks'],
        peakActivityHours: '2 PM - 6 PM',
        typicalCounterparties: 8,
      },
      anomalies: [],
    },
  ];

  return (
    <div>
      <h2 className="text-lg font-semibold text-gray-800 mb-3">Behavioral Profiling</h2>
      
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-3">
        {/* Customer List */}
        <div className="bg-gray-50 p-3">
          <h3 className="text-sm font-medium text-gray-800 mb-2">Customer Profiles</h3>
          
          <div className="space-y-2">
            {customers.map((customer) => (
              <div
                key={customer.id}
                onClick={() => setSelectedCustomer(customer)}
                className={`bg-white p-2 border-2 cursor-pointer transition-colors ${
                  selectedCustomer?.id === customer.id
                    ? 'border-blue-500'
                    : 'border-gray-200 hover:border-gray-300'
                }`}
              >
                <div className="flex justify-between items-start mb-1">
                  <div>
                    <p className="text-xs font-medium text-gray-800">{customer.name}</p>
                    <p className="text-xs text-gray-500">{customer.id}</p>
                  </div>
                  {customer.anomalies.length > 0 && (
                    <span className="px-1.5 py-0.5 bg-red-100 text-red-800 text-xs rounded">
                      {customer.anomalies.length} anomalies
                    </span>
                  )}
                </div>
              </div>
            ))}
          </div>

          <button className="w-full mt-2 px-3 py-1.5 text-xs bg-blue-600 text-white hover:bg-blue-700 transition-colors">
            Load More Customers
          </button>
        </div>

        {/* Profile Details */}
        <div className="lg:col-span-2 space-y-3">
          {selectedCustomer ? (
            <>
              {/* Profile Overview */}
              <div className="bg-white shadow-md p-3">
                <h3 className="text-sm font-medium text-gray-800 mb-2">
                  Behavioral Profile: {selectedCustomer.name}
                </h3>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                  <div className="bg-gray-50 p-2">
                    <p className="text-xs text-gray-600 mb-0.5">Avg Monthly Deposits</p>
                    <p className="text-sm font-bold text-blue-600">
                      USD {selectedCustomer.profile.avgMonthlyDeposits.toLocaleString()}
                    </p>
                  </div>

                  <div className="bg-gray-50 p-2">
                    <p className="text-xs text-gray-600 mb-0.5">Avg Monthly Withdrawals</p>
                    <p className="text-sm font-bold text-purple-600">
                      USD {selectedCustomer.profile.avgMonthlyWithdrawals.toLocaleString()}
                    </p>
                  </div>

                  <div className="bg-gray-50 p-2">
                    <p className="text-xs text-gray-600 mb-0.5">Typical Transaction</p>
                    <p className="text-sm font-bold text-green-600">
                      USD {selectedCustomer.profile.typicalTransactionAmount.toLocaleString()}
                    </p>
                  </div>

                  <div className="bg-gray-50 p-2">
                    <p className="text-xs text-gray-600 mb-0.5">Typical Counterparties</p>
                    <p className="text-sm font-bold text-orange-600">
                      {selectedCustomer.profile.typicalCounterparties}
                    </p>
                  </div>
                </div>

                <div className="mt-3 grid grid-cols-1 md:grid-cols-2 gap-2">
                  <div>
                    <p className="text-xs font-medium text-gray-700 mb-1">Preferred Channels</p>
                    <div className="flex flex-wrap gap-1">
                      {selectedCustomer.profile.preferredChannels.map((channel, index) => (
                        <span key={index} className="px-2 py-0.5 bg-blue-100 text-blue-800 text-xs rounded">
                          {channel}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div>
                    <p className="text-xs font-medium text-gray-700 mb-1">Peak Activity Hours</p>
                    <span className="px-2 py-0.5 bg-purple-100 text-purple-800 text-xs rounded inline-block">
                      {selectedCustomer.profile.peakActivityHours}
                    </span>
                  </div>
                </div>
              </div>

              {/* Anomalies */}
              <div className="bg-white shadow-md p-3">
                <h3 className="text-sm font-medium text-gray-800 mb-2">Detected Anomalies</h3>

                {selectedCustomer.anomalies.length > 0 ? (
                  <div className="space-y-2">
                    {selectedCustomer.anomalies.map((anomaly, index) => (
                      <div key={index} className="bg-red-50 border border-red-200 p-2">
                        <div className="flex justify-between items-start mb-1">
                          <div>
                            <p className="text-xs font-medium text-gray-800">{anomaly.type}</p>
                            <p className="text-xs text-gray-500">{anomaly.date}</p>
                          </div>
                          <span className={`px-1.5 py-0.5 text-xs font-medium ${
                            anomaly.severity === 'high' 
                              ? 'bg-red-100 text-red-800' 
                              : anomaly.severity === 'medium'
                              ? 'bg-yellow-100 text-yellow-800'
                              : 'bg-green-100 text-green-800'
                          }`}>
                            {anomaly.severity} severity
                          </span>
                        </div>
                        <p className="text-xs text-gray-600">{anomaly.description}</p>
                        <div className="mt-2 flex space-x-1">
                          <button className="px-2 py-1 bg-blue-600 text-white text-xs hover:bg-blue-700">
                            Create Alert
                          </button>
                          <button className="px-2 py-1 bg-gray-200 text-gray-800 text-xs hover:bg-gray-300">
                            Mark as Normal
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-6 text-gray-500 text-xs">
                    No anomalies detected for this customer
                  </div>
                )}
              </div>

              {/* Transaction Pattern Chart Placeholder */}
              <div className="bg-white shadow-md p-3">
                <h3 className="text-sm font-medium text-gray-800 mb-2">Transaction Pattern (Last 6 Months)</h3>
                <div className="h-48 bg-gray-50 flex items-center justify-center">
                  <p className="text-gray-500 text-xs">Chart visualization would appear here</p>
                </div>
              </div>
            </>
          ) : (
            <div className="bg-white shadow-md p-8 text-center text-gray-500 text-xs">
              Select a customer to view their behavioral profile
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default BehavioralProfiling;

