import React, { useState } from 'react';

const RiskAssessment = () => {
  const [selectedView, setSelectedView] = useState('customer');
  const [selectedCustomer, setSelectedCustomer] = useState(null);
  const [viewMode, setViewMode] = useState(null); // 'viewCustomer'

  const customerRisks = [
    { 
      id: 'CUST001', 
      name: 'Tendai Moyo', 
      bank: 'CBZ Bank', 
      riskScore: 75, 
      riskLevel: 'high', 
      lastUpdate: '2024-10-27',
      location: 'Harare',
      accountType: 'Individual',
      isPEP: false,
      transactionVolume: 'High',
      riskFactors: [
        { factor: 'Large cash transactions', score: 85, level: 'high' },
        { factor: 'Geographic location', score: 60, level: 'medium' },
        { factor: 'Transaction patterns', score: 75, level: 'high' },
        { factor: 'Source of funds', score: 70, level: 'high' },
      ]
    },
    { 
      id: 'CUST002', 
      name: 'Rudo Chihota', 
      bank: 'CABS', 
      riskScore: 45, 
      riskLevel: 'medium', 
      lastUpdate: '2024-10-26',
      location: 'Bulawayo',
      accountType: 'Individual',
      isPEP: false,
      transactionVolume: 'Medium',
      riskFactors: [
        { factor: 'Transaction frequency', score: 50, level: 'medium' },
        { factor: 'Account history', score: 40, level: 'medium' },
        { factor: 'Cross-border activity', score: 45, level: 'medium' },
        { factor: 'KYC completeness', score: 45, level: 'medium' },
      ]
    },
    { 
      id: 'CUST003', 
      name: 'Nhaka Enterprises', 
      bank: 'Steward Bank', 
      riskScore: 85, 
      riskLevel: 'high', 
      lastUpdate: '2024-10-25',
      location: 'Harare',
      accountType: 'Corporate',
      isPEP: true,
      transactionVolume: 'Very High',
      riskFactors: [
        { factor: 'PEP status', score: 95, level: 'high' },
        { factor: 'Complex ownership', score: 80, level: 'high' },
        { factor: 'High-risk industry', score: 75, level: 'high' },
        { factor: 'International transfers', score: 90, level: 'high' },
      ]
    },
    { 
      id: 'CUST004', 
      name: 'Farai Nyamande', 
      bank: 'Stanbic Bank', 
      riskScore: 25, 
      riskLevel: 'low', 
      lastUpdate: '2024-10-24',
      location: 'Mutare',
      accountType: 'Individual',
      isPEP: false,
      transactionVolume: 'Low',
      riskFactors: [
        { factor: 'Transaction patterns', score: 20, level: 'low' },
        { factor: 'Account activity', score: 25, level: 'low' },
        { factor: 'Geographic location', score: 30, level: 'low' },
        { factor: 'KYC verification', score: 25, level: 'low' },
      ]
    },
    { 
      id: 'CUST005', 
      name: 'Chipo Trading', 
      bank: 'NMB Bank', 
      riskScore: 55, 
      riskLevel: 'medium', 
      lastUpdate: '2024-10-23',
      location: 'Harare',
      accountType: 'Corporate',
      isPEP: false,
      transactionVolume: 'Medium',
      riskFactors: [
        { factor: 'Business type', score: 60, level: 'medium' },
        { factor: 'Cash intensity', score: 55, level: 'medium' },
        { factor: 'Transaction patterns', score: 50, level: 'medium' },
        { factor: 'Counterparty risk', score: 55, level: 'medium' },
      ]
    },
    { 
      id: 'CUST006', 
      name: 'Tapiwa Mpofu', 
      bank: 'CBZ Bank', 
      riskScore: 90, 
      riskLevel: 'high', 
      lastUpdate: '2024-10-22',
      location: 'Bulawayo',
      accountType: 'Individual',
      isPEP: true,
      transactionVolume: 'Very High',
      riskFactors: [
        { factor: 'PEP status', score: 95, level: 'high' },
        { factor: 'Large transactions', score: 90, level: 'high' },
        { factor: 'Multiple accounts', score: 85, level: 'high' },
        { factor: 'Beneficial ownership', score: 88, level: 'high' },
      ]
    },
  ];

  const transactionRisks = [
    { 
      id: 'TXN001', 
      date: '2024-10-27', 
      customer: 'Tendai Moyo', 
      bank: 'CBZ Bank',
      amount: 15000, 
      type: 'Cash Deposit',
      riskScore: 78,
      riskLevel: 'high',
      location: 'Harare',
      flags: ['Large amount', 'Cash transaction', 'Pattern deviation']
    },
    { 
      id: 'TXN002', 
      date: '2024-10-27', 
      customer: 'Nhaka Enterprises', 
      bank: 'Steward Bank',
      amount: 45000, 
      type: 'International Transfer',
      riskScore: 85,
      riskLevel: 'high',
      location: 'Harare',
      flags: ['High amount', 'Cross-border', 'High-risk country']
    },
    { 
      id: 'TXN003', 
      date: '2024-10-26', 
      customer: 'Rudo Chihota', 
      bank: 'CABS',
      amount: 5000, 
      type: 'Mobile Money',
      riskScore: 42,
      riskLevel: 'medium',
      location: 'Bulawayo',
      flags: ['Ecocash transfer', 'Unusual time']
    },
    { 
      id: 'TXN004', 
      date: '2024-10-26', 
      customer: 'Tapiwa Mpofu', 
      bank: 'CBZ Bank',
      amount: 25000, 
      type: 'Wire Transfer',
      riskScore: 88,
      riskLevel: 'high',
      location: 'Bulawayo',
      flags: ['PEP involved', 'Large amount', 'Rapid succession']
    },
    { 
      id: 'TXN005', 
      date: '2024-10-25', 
      customer: 'Chipo Trading', 
      bank: 'NMB Bank',
      amount: 8500, 
      type: 'Business Payment',
      riskScore: 48,
      riskLevel: 'medium',
      location: 'Harare',
      flags: ['Round amount', 'Cash intensive business']
    },
  ];

  const getRiskBadge = (level) => {
    const styles = {
      low: 'bg-green-100 text-green-800',
      medium: 'bg-yellow-100 text-yellow-800',
      high: 'bg-red-100 text-red-800',
    };
    return (
      <span className={`px-1.5 py-0.5 text-xs font-medium ${styles[level]}`}>
        {level.toUpperCase()}
      </span>
    );
  };

  const getRiskColor = (score) => {
    if (score < 30) return 'text-green-600';
    if (score < 60) return 'text-yellow-600';
    return 'text-red-600';
  };

  const handleViewCustomer = (customer) => {
    setSelectedCustomer(customer);
    setViewMode('viewCustomer');
  };

  const handleCloseModal = () => {
    setViewMode(null);
    setSelectedCustomer(null);
  };

  return (
    <div className="p-3 max-w-7xl mx-auto">
      {/* View Customer Details Modal */}
      {viewMode === 'viewCustomer' && selectedCustomer && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white p-4 max-w-3xl w-full mx-4 max-h-[90vh] overflow-y-auto">
            <div className="flex justify-between items-center mb-3">
              <h3 className="text-sm font-semibold text-gray-800">Customer Risk Details - {selectedCustomer.id}</h3>
              <button onClick={handleCloseModal} className="text-gray-500 hover:text-gray-700">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>

            <div className="space-y-3">
              {/* Customer Overview */}
              <div className="bg-gray-50 p-3 border border-gray-200">
                <div className="flex justify-between items-start mb-2">
                  <div>
                    <h4 className="text-sm font-semibold text-gray-800">{selectedCustomer.name}</h4>
                    <p className="text-xs text-gray-600">{selectedCustomer.bank} • {selectedCustomer.location}</p>
                  </div>
                  <div className="text-right">
                    <p className={`text-2xl font-bold ${getRiskColor(selectedCustomer.riskScore)}`}>
                      {selectedCustomer.riskScore}
                    </p>
                    <p className="text-xs text-gray-600">Risk Score</p>
                  </div>
                </div>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-2 text-xs mt-2">
                  <div>
                    <label className="font-medium text-gray-600">Customer ID:</label>
                    <p className="text-gray-900">{selectedCustomer.id}</p>
                  </div>
                  <div>
                    <label className="font-medium text-gray-600">Risk Level:</label>
                    <p>{getRiskBadge(selectedCustomer.riskLevel)}</p>
                  </div>
                  <div>
                    <label className="font-medium text-gray-600">Account Type:</label>
                    <p className="text-gray-900">{selectedCustomer.accountType}</p>
                  </div>
                  <div>
                    <label className="font-medium text-gray-600">PEP Status:</label>
                    <p className={`font-medium ${selectedCustomer.isPEP ? 'text-red-600' : 'text-green-600'}`}>
                      {selectedCustomer.isPEP ? 'Yes' : 'No'}
                    </p>
                  </div>
                  <div>
                    <label className="font-medium text-gray-600">Transaction Volume:</label>
                    <p className="text-gray-900">{selectedCustomer.transactionVolume}</p>
                  </div>
                  <div>
                    <label className="font-medium text-gray-600">Location:</label>
                    <p className="text-gray-900">{selectedCustomer.location}</p>
                  </div>
                  <div>
                    <label className="font-medium text-gray-600">Last Updated:</label>
                    <p className="text-gray-900">{selectedCustomer.lastUpdate}</p>
                  </div>
                  <div>
                    <label className="font-medium text-gray-600">Bank:</label>
                    <p className="text-gray-900">{selectedCustomer.bank}</p>
                  </div>
                </div>
              </div>

              {/* Risk Factors Breakdown */}
              <div>
                <h4 className="text-xs font-semibold text-gray-800 mb-2">Risk Factors Analysis</h4>
                <div className="space-y-2">
                  {selectedCustomer.riskFactors.map((factor, index) => (
                    <div key={index} className="bg-gray-50 p-2 border border-gray-200">
                      <div className="flex justify-between items-center mb-1">
                        <span className="text-xs font-medium text-gray-800">{factor.factor}</span>
                        <div className="flex items-center space-x-2">
                          <span className={`text-sm font-bold ${getRiskColor(factor.score)}`}>
                            {factor.score}
                          </span>
                          {getRiskBadge(factor.level)}
                        </div>
                      </div>
                      <div className="w-full bg-gray-200 h-1.5">
                        <div 
                          className={`h-1.5 ${factor.level === 'high' ? 'bg-red-600' : factor.level === 'medium' ? 'bg-yellow-600' : 'bg-green-600'}`}
                          style={{width: `${factor.score}%`}}
                        ></div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Composite Risk Score */}
              <div className="bg-blue-50 p-3 border border-blue-200">
                <h4 className="text-xs font-semibold text-gray-800 mb-2">Overall Risk Assessment</h4>
                <p className="text-xs text-gray-700">
                  This customer has been assigned a <span className="font-bold">{selectedCustomer.riskLevel.toUpperCase()}</span> risk 
                  rating with an overall score of <span className="font-bold">{selectedCustomer.riskScore}</span> out of 100.
                  {selectedCustomer.isPEP && ' As a Politically Exposed Person (PEP), enhanced due diligence is required.'}
                  {' '}Based on transaction volume and patterns, continuous monitoring is recommended.
                </p>
              </div>
            </div>

            <div className="flex justify-end space-x-2 mt-4">
              <button
                onClick={handleCloseModal}
                className="px-3 py-1.5 text-xs border border-gray-300 text-gray-700 hover:bg-gray-50"
              >
                Close
              </button>
              <button className="px-3 py-1.5 text-xs bg-purple-600 text-white hover:bg-purple-700">
                Recalculate Risk
              </button>
              <button className="px-3 py-1.5 text-xs bg-blue-600 text-white hover:bg-blue-700">
                View Transactions
              </button>
            </div>
          </div>
        </div>
      )}

      <div className="mb-4">
        <h1 className="text-xl font-bold text-gray-800 mb-1">
          Risk Assessment & Scoring
        </h1>
        <p className="text-xs text-gray-600">
          Quantify customer and transactional risk dynamically
        </p>
      </div>

      {/* Risk Distribution Dashboard */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-2 mb-3">
        <div className="bg-red-50 p-2 border border-red-200">
          <p className="text-xs text-gray-600 mb-0.5">High Risk</p>
          <p className="text-lg font-bold text-red-600">
            {customerRisks.filter(c => c.riskLevel === 'high').length}
          </p>
          <p className="text-xs text-gray-500 mt-0.5">
            {((customerRisks.filter(c => c.riskLevel === 'high').length / customerRisks.length) * 100).toFixed(0)}% of total
          </p>
        </div>

        <div className="bg-yellow-50 p-2 border border-yellow-200">
          <p className="text-xs text-gray-600 mb-0.5">Medium Risk</p>
          <p className="text-lg font-bold text-yellow-600">
            {customerRisks.filter(c => c.riskLevel === 'medium').length}
          </p>
          <p className="text-xs text-gray-500 mt-0.5">
            {((customerRisks.filter(c => c.riskLevel === 'medium').length / customerRisks.length) * 100).toFixed(0)}% of total
          </p>
        </div>

        <div className="bg-green-50 p-2 border border-green-200">
          <p className="text-xs text-gray-600 mb-0.5">Low Risk</p>
          <p className="text-lg font-bold text-green-600">
            {customerRisks.filter(c => c.riskLevel === 'low').length}
          </p>
          <p className="text-xs text-gray-500 mt-0.5">
            {((customerRisks.filter(c => c.riskLevel === 'low').length / customerRisks.length) * 100).toFixed(0)}% of total
          </p>
        </div>

        <div className="bg-blue-50 p-2 border border-blue-200">
          <p className="text-xs text-gray-600 mb-0.5">Avg Risk Score</p>
          <p className="text-lg font-bold text-blue-600">
            {Math.round(customerRisks.reduce((sum, c) => sum + c.riskScore, 0) / customerRisks.length)}
          </p>
          <p className="text-xs text-gray-500 mt-0.5">Across all customers</p>
        </div>
      </div>

      {/* View Tabs */}
      <div className="bg-white shadow-md mb-3">
        <div className="border-b border-gray-200">
          <nav className="flex -mb-px">
            <button
              onClick={() => setSelectedView('customer')}
              className={`py-2 px-4 text-xs font-medium border-b-2 transition-colors ${
                selectedView === 'customer'
                  ? 'border-blue-600 text-blue-600'
                  : 'border-transparent text-gray-600 hover:text-gray-800 hover:border-gray-300'
              }`}
            >
              Customer Risk Model
            </button>
            <button
              onClick={() => setSelectedView('transaction')}
              className={`py-2 px-4 text-xs font-medium border-b-2 transition-colors ${
                selectedView === 'transaction'
                  ? 'border-blue-600 text-blue-600'
                  : 'border-transparent text-gray-600 hover:text-gray-800 hover:border-gray-300'
              }`}
            >
              Transaction Risk Model
            </button>
            <button
              onClick={() => setSelectedView('dashboard')}
              className={`py-2 px-4 text-xs font-medium border-b-2 transition-colors ${
                selectedView === 'dashboard'
                  ? 'border-blue-600 text-blue-600'
                  : 'border-transparent text-gray-600 hover:text-gray-800 hover:border-gray-300'
              }`}
            >
              Risk Dashboard
            </button>
          </nav>
        </div>

        <div className="p-3">
          {selectedView === 'customer' && (
            <div>
              <h2 className="text-sm font-semibold text-gray-800 mb-2">Customer Risk Ratings</h2>
              
              <div className="overflow-x-auto">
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
                        Bank
                      </th>
                      <th className="px-3 py-2 text-left text-xs font-medium text-gray-500 uppercase">
                        Risk Score
                      </th>
                      <th className="px-3 py-2 text-left text-xs font-medium text-gray-500 uppercase">
                        Risk Level
                      </th>
                      <th className="px-3 py-2 text-left text-xs font-medium text-gray-500 uppercase">
                        Last Update
                      </th>
                      <th className="px-3 py-2 text-left text-xs font-medium text-gray-500 uppercase">
                        Actions
                      </th>
                    </tr>
                  </thead>
                  <tbody className="bg-white divide-y divide-gray-200">
                    {customerRisks.map((customer) => (
                      <tr key={customer.id} className="hover:bg-gray-50">
                        <td className="px-3 py-2 whitespace-nowrap text-xs font-medium text-gray-900">
                          {customer.id}
                        </td>
                        <td className="px-3 py-2 whitespace-nowrap text-xs text-gray-900">
                          {customer.name}
                        </td>
                        <td className="px-3 py-2 whitespace-nowrap text-xs text-gray-900">
                          {customer.bank}
                        </td>
                        <td className="px-3 py-2 whitespace-nowrap">
                          <span className={`text-lg font-bold ${getRiskColor(customer.riskScore)}`}>
                            {customer.riskScore}
                          </span>
                        </td>
                        <td className="px-3 py-2 whitespace-nowrap text-xs">
                          {getRiskBadge(customer.riskLevel)}
                        </td>
                        <td className="px-3 py-2 whitespace-nowrap text-xs text-gray-600">
                          {customer.lastUpdate}
                        </td>
                        <td className="px-3 py-2 whitespace-nowrap text-xs space-x-1">
                          <button 
                            onClick={() => handleViewCustomer(customer)}
                            className="text-blue-600 hover:text-blue-800 font-medium"
                          >
                            View Details
                          </button>
                          <button className="text-purple-600 hover:text-purple-800 font-medium">
                            Recalculate
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {selectedView === 'transaction' && (
            <div>
              <h2 className="text-sm font-semibold text-gray-800 mb-2">Transaction Risk Scoring</h2>
              
              <div className="overflow-x-auto">
                <table className="min-w-full divide-y divide-gray-200">
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="px-3 py-2 text-left text-xs font-medium text-gray-500 uppercase">
                        Transaction ID
                      </th>
                      <th className="px-3 py-2 text-left text-xs font-medium text-gray-500 uppercase">
                        Date
                      </th>
                      <th className="px-3 py-2 text-left text-xs font-medium text-gray-500 uppercase">
                        Customer
                      </th>
                      <th className="px-3 py-2 text-left text-xs font-medium text-gray-500 uppercase">
                        Bank
                      </th>
                      <th className="px-3 py-2 text-left text-xs font-medium text-gray-500 uppercase">
                        Type
                      </th>
                      <th className="px-3 py-2 text-left text-xs font-medium text-gray-500 uppercase">
                        Amount
                      </th>
                      <th className="px-3 py-2 text-left text-xs font-medium text-gray-500 uppercase">
                        Risk Score
                      </th>
                      <th className="px-3 py-2 text-left text-xs font-medium text-gray-500 uppercase">
                        Risk Level
                      </th>
                      <th className="px-3 py-2 text-left text-xs font-medium text-gray-500 uppercase">
                        Risk Flags
                      </th>
                    </tr>
                  </thead>
                  <tbody className="bg-white divide-y divide-gray-200">
                    {transactionRisks.map((txn) => (
                      <tr key={txn.id} className="hover:bg-gray-50">
                        <td className="px-3 py-2 whitespace-nowrap text-xs font-medium text-gray-900">
                          {txn.id}
                        </td>
                        <td className="px-3 py-2 whitespace-nowrap text-xs text-gray-900">
                          {txn.date}
                        </td>
                        <td className="px-3 py-2 whitespace-nowrap text-xs text-gray-900">
                          <div>
                            <div className="font-medium">{txn.customer}</div>
                            <div className="text-xs text-gray-500">{txn.location}</div>
                          </div>
                        </td>
                        <td className="px-3 py-2 whitespace-nowrap text-xs text-gray-900">
                          {txn.bank}
                        </td>
                        <td className="px-3 py-2 whitespace-nowrap text-xs text-gray-900">
                          {txn.type}
                        </td>
                        <td className="px-3 py-2 whitespace-nowrap text-xs font-semibold text-gray-900">
                          USD {txn.amount.toLocaleString()}
                        </td>
                        <td className="px-3 py-2 whitespace-nowrap">
                          <span className={`text-lg font-bold ${getRiskColor(txn.riskScore)}`}>
                            {txn.riskScore}
                          </span>
                        </td>
                        <td className="px-3 py-2 whitespace-nowrap text-xs">
                          {getRiskBadge(txn.riskLevel)}
                        </td>
                        <td className="px-3 py-2 text-xs">
                          <div className="flex flex-wrap gap-1">
                            {txn.flags.map((flag, idx) => (
                              <span key={idx} className="px-1.5 py-0.5 bg-orange-100 text-orange-800 text-xs whitespace-nowrap">
                                {flag}
                              </span>
                            ))}
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* Transaction Risk Factors Legend */}
              <div className="mt-3 bg-gray-50 p-3">
                <h3 className="text-xs font-semibold text-gray-800 mb-2">Risk Scoring Factors:</h3>
                <div className="grid grid-cols-2 gap-2 text-xs text-gray-700">
                  <div>• Transaction volume and velocity</div>
                  <div>• Geographic risk (Harare, Bulawayo, cross-border)</div>
                  <div>• Counterparty risk assessment</div>
                  <div>• Source of funds verification</div>
                  <div>• Historical transaction patterns</div>
                  <div>• Mobile money integration (Ecocash, Innbucks)</div>
                  <div>• Time of transaction</div>
                  <div>• PEP involvement</div>
                </div>
              </div>
            </div>
          )}

          {selectedView === 'dashboard' && (
            <div>
              <h2 className="text-sm font-semibold text-gray-800 mb-2">Risk Dashboard</h2>
              
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-3">
                {/* Risk Distribution Visualization */}
                <div className="bg-gray-50 p-3">
                  <h3 className="text-xs font-medium text-gray-800 mb-3">Risk Distribution</h3>
                  <div className="flex items-center justify-center mb-3">
                    {/* Simple Donut Chart using CSS */}
                    <div className="relative w-40 h-40">
                      <svg viewBox="0 0 100 100" className="transform -rotate-90">
                        {/* High Risk - Red (50%) */}
                        <circle
                          cx="50"
                          cy="50"
                          r="40"
                          fill="none"
                          stroke="#dc2626"
                          strokeWidth="20"
                          strokeDasharray="125.6 251.2"
                          strokeDashoffset="0"
                        />
                        {/* Medium Risk - Yellow (33%) */}
                        <circle
                          cx="50"
                          cy="50"
                          r="40"
                          fill="none"
                          stroke="#ca8a04"
                          strokeWidth="20"
                          strokeDasharray="83.7 251.2"
                          strokeDashoffset="-125.6"
                        />
                        {/* Low Risk - Green (17%) */}
                        <circle
                          cx="50"
                          cy="50"
                          r="40"
                          fill="none"
                          stroke="#16a34a"
                          strokeWidth="20"
                          strokeDasharray="42.7 251.2"
                          strokeDashoffset="-209.3"
                        />
                      </svg>
                      <div className="absolute inset-0 flex items-center justify-center">
                        <div className="text-center">
                          <p className="text-lg font-bold text-gray-800">{customerRisks.length}</p>
                          <p className="text-xs text-gray-600">Customers</p>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="space-y-1">
                    <div className="flex items-center justify-between text-xs">
                      <div className="flex items-center">
                        <div className="w-3 h-3 bg-red-600 mr-2"></div>
                        <span className="text-gray-700">High Risk</span>
                      </div>
                      <span className="font-medium text-gray-900">
                        {customerRisks.filter(c => c.riskLevel === 'high').length} ({((customerRisks.filter(c => c.riskLevel === 'high').length / customerRisks.length) * 100).toFixed(0)}%)
                      </span>
                    </div>
                    <div className="flex items-center justify-between text-xs">
                      <div className="flex items-center">
                        <div className="w-3 h-3 bg-yellow-600 mr-2"></div>
                        <span className="text-gray-700">Medium Risk</span>
                      </div>
                      <span className="font-medium text-gray-900">
                        {customerRisks.filter(c => c.riskLevel === 'medium').length} ({((customerRisks.filter(c => c.riskLevel === 'medium').length / customerRisks.length) * 100).toFixed(0)}%)
                      </span>
                    </div>
                    <div className="flex items-center justify-between text-xs">
                      <div className="flex items-center">
                        <div className="w-3 h-3 bg-green-600 mr-2"></div>
                        <span className="text-gray-700">Low Risk</span>
                      </div>
                      <span className="font-medium text-gray-900">
                        {customerRisks.filter(c => c.riskLevel === 'low').length} ({((customerRisks.filter(c => c.riskLevel === 'low').length / customerRisks.length) * 100).toFixed(0)}%)
                      </span>
                    </div>
                  </div>
                </div>

                {/* Risk Trend Visualization */}
                <div className="bg-gray-50 p-3">
                  <h3 className="text-xs font-medium text-gray-800 mb-2">Risk Trend (6 Months)</h3>
                  <div className="h-48 flex items-end justify-between px-2 pb-6 pt-2 space-x-1">
                    {/* Simple Bar Chart */}
                    {[
                      { month: 'May', value: 45 },
                      { month: 'Jun', value: 52 },
                      { month: 'Jul', value: 58 },
                      { month: 'Aug', value: 55 },
                      { month: 'Sep', value: 61 },
                      { month: 'Oct', value: 58 }
                    ].map((data, idx) => (
                      <div key={idx} className="flex-1 flex flex-col items-center">
                        <div 
                          className={`w-full ${
                            data.value > 60 ? 'bg-red-500' : 
                            data.value > 50 ? 'bg-yellow-500' : 
                            'bg-green-500'
                          } transition-all hover:opacity-80 relative group`}
                          style={{ height: `${data.value * 1.5}%` }}
                        >
                          <span className="absolute -top-5 left-1/2 transform -translate-x-1/2 text-xs font-medium text-gray-700 opacity-0 group-hover:opacity-100">
                            {data.value}
                          </span>
                        </div>
                        <span className="text-xs text-gray-600 mt-1">{data.month}</span>
                      </div>
                    ))}
                  </div>
                  <div className="text-center mt-2">
                    <p className="text-xs text-gray-600">Average Risk Score by Month</p>
                  </div>
                </div>

                {/* Risk by Region */}
                <div className="bg-gray-50 p-3">
                  <h3 className="text-xs font-medium text-gray-800 mb-2">Risk by Region (Zimbabwe)</h3>
                  <div className="space-y-2">
                    <div className="flex justify-between items-center group">
                      <span className="text-xs text-gray-700 w-16">Harare</span>
                      <div className="flex-1 flex items-center space-x-2">
                        <div className="flex-1 bg-gray-200 h-6 relative overflow-hidden">
                          <div className="bg-yellow-600 h-6 transition-all duration-500 flex items-center justify-end pr-1" style={{width: '60%'}}>
                            <span className="text-xs font-medium text-white">60</span>
                          </div>
                        </div>
                        <span className="text-xs font-medium text-gray-700 w-8 text-right">3</span>
                      </div>
                    </div>
                    <div className="flex justify-between items-center group">
                      <span className="text-xs text-gray-700 w-16">Bulawayo</span>
                      <div className="flex-1 flex items-center space-x-2">
                        <div className="flex-1 bg-gray-200 h-6 relative overflow-hidden">
                          <div className="bg-red-600 h-6 transition-all duration-500 flex items-center justify-end pr-1" style={{width: '75%'}}>
                            <span className="text-xs font-medium text-white">75</span>
                          </div>
                        </div>
                        <span className="text-xs font-medium text-gray-700 w-8 text-right">2</span>
                      </div>
                    </div>
                    <div className="flex justify-between items-center group">
                      <span className="text-xs text-gray-700 w-16">Mutare</span>
                      <div className="flex-1 flex items-center space-x-2">
                        <div className="flex-1 bg-gray-200 h-6 relative overflow-hidden">
                          <div className="bg-yellow-600 h-6 transition-all duration-500 flex items-center justify-end pr-1" style={{width: '45%'}}>
                            <span className="text-xs font-medium text-white">45</span>
                          </div>
                        </div>
                        <span className="text-xs font-medium text-gray-700 w-8 text-right">1</span>
                      </div>
                    </div>
                    <div className="flex justify-between items-center group">
                      <span className="text-xs text-gray-700 w-16">Gweru</span>
                      <div className="flex-1 flex items-center space-x-2">
                        <div className="flex-1 bg-gray-200 h-6 relative overflow-hidden">
                          <div className="bg-green-600 h-6 transition-all duration-500 flex items-center justify-end pr-1" style={{width: '25%'}}>
                            <span className="text-xs font-medium text-white">25</span>
                          </div>
                        </div>
                        <span className="text-xs font-medium text-gray-700 w-8 text-right">0</span>
                      </div>
                    </div>
                  </div>
                  <p className="text-xs text-gray-500 mt-2 text-center">Avg Risk Score | # of Customers</p>
                </div>

                {/* Top Risk Factors */}
                <div className="bg-gray-50 p-3">
                  <h3 className="text-xs font-medium text-gray-800 mb-2">Top Risk Factors</h3>
                  <div className="space-y-2">
                    {[
                      { factor: 'High Transaction Volume', count: 8, level: 'high', score: 85 },
                      { factor: 'Cross-Border Transfers', count: 5, level: 'high', score: 80 },
                      { factor: 'PEP Status', count: 4, level: 'high', score: 92 },
                      { factor: 'Geographic Risk', count: 6, level: 'medium', score: 55 },
                      { factor: 'Cash Intensive Business', count: 3, level: 'medium', score: 58 },
                    ].map((item, idx) => (
                      <div key={idx} className="bg-white p-2">
                        <div className="flex items-center justify-between mb-1">
                          <div className="flex items-center flex-1">
                            <span className="text-xs text-gray-700 flex-1">{item.factor}</span>
                            <span className="text-xs text-gray-500 mr-2">({item.count})</span>
                          </div>
                          <span className={`px-1.5 py-0.5 text-xs font-medium ${
                            item.level === 'high' ? 'bg-red-100 text-red-800' : 'bg-yellow-100 text-yellow-800'
                          }`}>
                            {item.level === 'high' ? 'High' : 'Medium'}
                          </span>
                        </div>
                        <div className="w-full bg-gray-200 h-1">
                          <div 
                            className={`h-1 ${item.level === 'high' ? 'bg-red-600' : 'bg-yellow-600'}`}
                            style={{width: `${item.score}%`}}
                          ></div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Additional Risk Metrics */}
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-3 mt-3">
                {/* Risk Score Distribution */}
                <div className="bg-gray-50 p-3">
                  <h3 className="text-xs font-medium text-gray-800 mb-2">Risk Score Distribution</h3>
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-xs text-gray-700">0-30 (Low)</span>
                      <div className="flex items-center flex-1 ml-2">
                        <div className="flex-1 bg-gray-200 h-4">
                          <div className="bg-green-600 h-4 flex items-center justify-center text-xs text-white font-medium" style={{width: '17%'}}>
                            1
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-xs text-gray-700">31-60 (Med)</span>
                      <div className="flex items-center flex-1 ml-2">
                        <div className="flex-1 bg-gray-200 h-4">
                          <div className="bg-yellow-600 h-4 flex items-center justify-center text-xs text-white font-medium" style={{width: '33%'}}>
                            2
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-xs text-gray-700">61+ (High)</span>
                      <div className="flex items-center flex-1 ml-2">
                        <div className="flex-1 bg-gray-200 h-4">
                          <div className="bg-red-600 h-4 flex items-center justify-center text-xs text-white font-medium" style={{width: '50%'}}>
                            3
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Bank Risk Profile */}
                <div className="bg-gray-50 p-3">
                  <h3 className="text-xs font-medium text-gray-800 mb-2">Risk by Bank</h3>
                  <div className="space-y-1.5">
                    {[
                      { bank: 'CBZ Bank', risk: 82, customers: 2 },
                      { bank: 'Steward Bank', risk: 85, customers: 1 },
                      { bank: 'CABS', risk: 45, customers: 1 },
                      { bank: 'Stanbic Bank', risk: 25, customers: 1 },
                      { bank: 'NMB Bank', risk: 55, customers: 1 },
                    ].map((item, idx) => (
                      <div key={idx} className="flex items-center justify-between text-xs">
                        <span className="text-gray-700 w-20 truncate">{item.bank}</span>
                        <div className="flex-1 mx-2 bg-gray-200 h-3">
                          <div 
                            className={`h-3 ${
                              item.risk > 70 ? 'bg-red-600' : 
                              item.risk > 50 ? 'bg-yellow-600' : 
                              'bg-green-600'
                            }`}
                            style={{width: `${item.risk}%`}}
                          ></div>
                        </div>
                        <span className="font-medium text-gray-700 w-8 text-right">{item.risk}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Alert Statistics */}
                <div className="bg-gray-50 p-3">
                  <h3 className="text-xs font-medium text-gray-800 mb-2">Monthly Alerts</h3>
                  <div className="h-32 flex items-end justify-between space-x-1">
                    {[12, 18, 15, 22, 19, 25, 21].map((value, idx) => (
                      <div key={idx} className="flex-1 flex flex-col items-center">
                        <span className="text-xs font-medium text-gray-700 mb-1">{value}</span>
                        <div 
                          className="w-full bg-blue-500 hover:bg-blue-600 transition-all"
                          style={{ height: `${(value / 25) * 100}%` }}
                        ></div>
                      </div>
                    ))}
                  </div>
                  <div className="flex justify-between mt-2 text-xs text-gray-600">
                    <span>Apr</span>
                    <span>Oct</span>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default RiskAssessment;

