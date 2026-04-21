import { useState } from 'react';

const WireTransferMonitoring = () => {
  const [activeTab, setActiveTab] = useState('monitoring');
  const [selectedTransfer, setSelectedTransfer] = useState(null);
  const [showModal, setShowModal] = useState(false);

  // Sample wire transfer data with Zimbabwean context
  const [wireTransfers] = useState([
    {
      id: 'WT-2024-001',
      date: '2024-10-28',
      time: '14:23:15',
      sender: 'Tendai Moyo',
      senderAccount: 'ACC-CBZ-12345',
      senderBank: 'CBZ Bank',
      senderCountry: 'Zimbabwe',
      senderAddress: '123 Nelson Mandela Ave, Harare',
      receiver: 'Shanghai Trading Ltd',
      receiverAccount: 'ACC-BOC-98765',
      receiverBank: 'Bank of China',
      receiverCountry: 'China',
      receiverAddress: '456 Pudong Street, Shanghai',
      amount: 125000,
      currency: 'USD',
      purpose: 'Import of machinery',
      swiftCode: 'BKCHCNBJ950',
      reference: 'INV-2024-0891',
      intermediaryBank: 'Standard Chartered Bank',
      riskScore: 85,
      riskLevel: 'High',
      flags: ['High Value', 'Sanctioned Country Risk', 'First Time Counterparty'],
      status: 'Under Review',
      analyst: 'Ruvimbo Nyathi',
      notes: 'First transaction to China. Enhanced due diligence required for high-risk jurisdiction.'
    },
    {
      id: 'WT-2024-002',
      date: '2024-10-28',
      time: '11:45:32',
      sender: 'Nhaka Enterprises',
      senderAccount: 'ACC-SBK-67890',
      senderBank: 'Steward Bank',
      senderCountry: 'Zimbabwe',
      senderAddress: '789 Kwame Nkrumah Ave, Harare',
      receiver: 'Dubai Gold Traders',
      receiverAccount: 'ACC-ENBD-54321',
      receiverBank: 'Emirates NBD',
      receiverCountry: 'UAE',
      receiverAddress: 'Gold Souk, Dubai',
      amount: 250000,
      currency: 'USD',
      purpose: 'Gold export proceeds',
      swiftCode: 'EBILAEAD',
      reference: 'GOLD-EXP-2024-045',
      intermediaryBank: 'HSBC Bank Middle East',
      riskScore: 92,
      riskLevel: 'Critical',
      flags: ['Very High Value', 'Gold Trade', 'High Risk Jurisdiction', 'Structured Pattern'],
      status: 'Escalated',
      analyst: 'Tapiwa Mpofu',
      notes: 'Multiple high-value gold transactions in past 30 days. Pattern suggests possible trade-based ML. Escalated to senior management.'
    },
    {
      id: 'WT-2024-003',
      date: '2024-10-27',
      sender: 'Rudo Chihota',
      senderBank: 'CABS',
      senderCountry: 'Zimbabwe',
      receiver: 'London Properties Ltd',
      receiverBank: 'Barclays UK',
      receiverCountry: 'United Kingdom',
      amount: 85000,
      currency: 'GBP',
      purpose: 'Property investment',
      riskScore: 68,
      riskLevel: 'Medium',
      flags: ['Real Estate Transaction', 'Cross-Border'],
      status: 'Cleared'
    },
    {
      id: 'WT-2024-004',
      date: '2024-10-27',
      sender: 'Farai Nyamande',
      senderBank: 'Stanbic Bank',
      senderCountry: 'Zimbabwe',
      receiver: 'Tech Solutions SA',
      receiverBank: 'Standard Bank SA',
      receiverCountry: 'South Africa',
      amount: 45000,
      currency: 'USD',
      purpose: 'IT services payment',
      riskScore: 42,
      riskLevel: 'Low',
      flags: ['Regular Business'],
      status: 'Cleared'
    }
  ]);

  const [patterns] = useState([
    {
      pattern: 'Layering Detection',
      description: 'Multiple sequential transfers through intermediary banks',
      occurrences: 12,
      severity: 'High',
      entities: ['Nhaka Enterprises', 'Chipo Trading'],
      period: 'Last 30 days'
    },
    {
      pattern: 'Round Dollar Amounts',
      description: 'Frequent transfers in exact round numbers (e.g., $50,000, $100,000)',
      occurrences: 8,
      severity: 'Medium',
      entities: ['Tendai Moyo', 'Farai Nyamande'],
      period: 'Last 14 days'
    },
    {
      pattern: 'Rapid Movement',
      description: 'Funds transferred out within 24 hours of receipt',
      occurrences: 5,
      severity: 'High',
      entities: ['Rudo Chihota'],
      period: 'Last 7 days'
    },
    {
      pattern: 'High-Risk Corridors',
      description: 'Transfers to/from high-risk jurisdictions',
      occurrences: 18,
      severity: 'Critical',
      entities: ['Nhaka Enterprises', 'Tendai Moyo', 'Chipo Trading'],
      period: 'Last 30 days'
    }
  ]);

  const [sanctionedEntities] = useState([
    {
      entity: 'Tehran Oil Trading Co.',
      country: 'Iran',
      sanctionList: 'OFAC SDN',
      matchType: 'Name Match',
      matchScore: 95,
      relatedTransfers: 2,
      status: 'Blocked'
    },
    {
      entity: 'Pyongyang Trading Ltd',
      country: 'North Korea',
      sanctionList: 'UN Sanctions',
      matchType: 'Alias Match',
      matchScore: 88,
      relatedTransfers: 1,
      status: 'Blocked'
    }
  ]);

  const getRiskBadge = (level) => {
    const badges = {
      'Critical': 'bg-red-100 text-red-800 border border-red-200',
      'High': 'bg-orange-100 text-orange-800 border border-orange-200',
      'Medium': 'bg-yellow-100 text-yellow-800 border border-yellow-200',
      'Low': 'bg-green-100 text-green-800 border border-green-200'
    };
    return badges[level] || 'bg-gray-100 text-gray-800';
  };

  const getStatusBadge = (status) => {
    const badges = {
      'Under Review': 'bg-blue-100 text-blue-800 border border-blue-200',
      'Escalated': 'bg-red-100 text-red-800 border border-red-200',
      'Cleared': 'bg-green-100 text-green-800 border border-green-200',
      'Blocked': 'bg-red-100 text-red-800 border border-red-200'
    };
    return badges[status] || 'bg-gray-100 text-gray-800';
  };

  const handleViewDetails = (transfer) => {
    setSelectedTransfer(transfer);
    setShowModal(true);
  };

  const handleCloseModal = () => {
    setShowModal(false);
    setSelectedTransfer(null);
  };

  return (
    <div className="p-3">
      <div className="mb-4">
        <h1 className="text-xl font-bold text-gray-900">Advanced Wire Transfer Monitoring</h1>
        <p className="text-xs text-gray-600 mt-1">Real-time monitoring and analysis of international wire transfers for AML compliance</p>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-3 mb-4">
        <div className="bg-white p-3 border border-gray-200">
          <div className="text-xs text-gray-600">Total Transfers (Today)</div>
          <div className="text-2xl font-bold text-gray-900">247</div>
          <div className="text-xs text-green-600 mt-1">↑ 12% from yesterday</div>
        </div>
        <div className="bg-white p-3 border border-gray-200">
          <div className="text-xs text-gray-600">High Risk Transfers</div>
          <div className="text-2xl font-bold text-orange-600">18</div>
          <div className="text-xs text-orange-600 mt-1">7.3% of total</div>
        </div>
        <div className="bg-white p-3 border border-gray-200">
          <div className="text-xs text-gray-600">Blocked Transfers</div>
          <div className="text-2xl font-bold text-red-600">3</div>
          <div className="text-xs text-red-600 mt-1">Sanctions match</div>
        </div>
        <div className="bg-white p-3 border border-gray-200">
          <div className="text-xs text-gray-600">Total Value (USD)</div>
          <div className="text-2xl font-bold text-gray-900">$8.4M</div>
          <div className="text-xs text-gray-600 mt-1">Across all transfers</div>
        </div>
      </div>

      {/* Tabs */}
      <div className="border-b border-gray-200 mb-3">
        <div className="flex space-x-1">
          {['monitoring', 'patterns', 'sanctions', 'analytics'].map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`py-2 px-4 text-xs font-medium border-b-2 transition-colors ${
                activeTab === tab
                  ? 'border-blue-500 text-blue-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              }`}
            >
              {tab === 'monitoring' && 'Real-Time Monitoring'}
              {tab === 'patterns' && 'Pattern Detection'}
              {tab === 'sanctions' && 'Sanctions Screening'}
              {tab === 'analytics' && 'Analytics & Reports'}
            </button>
          ))}
        </div>
      </div>

      {/* Tab Content */}
      <div className="bg-white border border-gray-200 p-3">
        {activeTab === 'monitoring' && (
          <div className="space-y-3">
            <div className="flex justify-between items-center mb-3">
              <h2 className="text-sm font-semibold text-gray-900">Recent Wire Transfers</h2>
              <div className="flex gap-2">
                <button className="px-4 py-1.5 bg-white border border-gray-300 text-xs font-medium text-gray-700 hover:bg-gray-50">
                  Filter
                </button>
                <button className="px-4 py-1.5 bg-blue-600 text-white text-xs font-medium hover:bg-blue-700">
                  Export Report
                </button>
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-gray-200">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-3 py-2 text-left text-xs font-medium text-gray-700 uppercase tracking-wider">Transfer ID</th>
                    <th className="px-3 py-2 text-left text-xs font-medium text-gray-700 uppercase tracking-wider">Date</th>
                    <th className="px-3 py-2 text-left text-xs font-medium text-gray-700 uppercase tracking-wider">Sender</th>
                    <th className="px-3 py-2 text-left text-xs font-medium text-gray-700 uppercase tracking-wider">Receiver</th>
                    <th className="px-3 py-2 text-left text-xs font-medium text-gray-700 uppercase tracking-wider">Amount</th>
                    <th className="px-3 py-2 text-left text-xs font-medium text-gray-700 uppercase tracking-wider">Risk Score</th>
                    <th className="px-3 py-2 text-left text-xs font-medium text-gray-700 uppercase tracking-wider">Status</th>
                    <th className="px-3 py-2 text-left text-xs font-medium text-gray-700 uppercase tracking-wider">Actions</th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  {wireTransfers.map((transfer) => (
                    <tr key={transfer.id} className="hover:bg-gray-50">
                      <td className="px-3 py-3 text-xs font-medium text-blue-600">{transfer.id}</td>
                      <td className="px-3 py-3 text-xs text-gray-900">{transfer.date}</td>
                      <td className="px-3 py-3 text-xs">
                        <div className="font-medium text-gray-900">{transfer.sender}</div>
                        <div className="text-gray-500">{transfer.senderBank}, {transfer.senderCountry}</div>
                      </td>
                      <td className="px-3 py-3 text-xs">
                        <div className="font-medium text-gray-900">{transfer.receiver}</div>
                        <div className="text-gray-500">{transfer.receiverBank}, {transfer.receiverCountry}</div>
                      </td>
                      <td className="px-3 py-3 text-xs font-semibold text-gray-900">
                        {transfer.currency} {transfer.amount.toLocaleString()}
                      </td>
                      <td className="px-3 py-3 text-xs">
                        <div className="flex items-center gap-2">
                          <div className="w-16 bg-gray-200 h-2">
                            <div 
                              className={`h-2 ${
                                transfer.riskScore >= 80 ? 'bg-red-500' :
                                transfer.riskScore >= 60 ? 'bg-orange-500' :
                                transfer.riskScore >= 40 ? 'bg-yellow-500' : 'bg-green-500'
                              }`}
                              style={{ width: `${transfer.riskScore}%` }}
                            ></div>
                          </div>
                          <span className="font-medium">{transfer.riskScore}</span>
                        </div>
                        <span className={`inline-block px-2 py-0.5 text-xs font-medium mt-1 ${getRiskBadge(transfer.riskLevel)}`}>
                          {transfer.riskLevel}
                        </span>
                      </td>
                      <td className="px-3 py-3 text-xs">
                        <span className={`inline-block px-2 py-1 text-xs font-medium ${getStatusBadge(transfer.status)}`}>
                          {transfer.status}
                        </span>
                        <div className="mt-1 space-y-0.5">
                          {transfer.flags.map((flag, idx) => (
                            <div key={idx} className="text-xs text-gray-600">• {flag}</div>
                          ))}
                        </div>
                      </td>
                      <td className="px-3 py-3 text-xs">
                        <button 
                          onClick={() => handleViewDetails(transfer)}
                          className="text-blue-600 hover:text-blue-800 font-medium"
                        >
                          View Details
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {activeTab === 'patterns' && (
          <div className="space-y-3">
            <h2 className="text-sm font-semibold text-gray-900 mb-3">Suspicious Pattern Detection</h2>
            <p className="text-xs text-gray-600 mb-3">
              Advanced algorithms detecting potential money laundering patterns in wire transfer activity
            </p>

            <div className="grid gap-3">
              {patterns.map((pattern, idx) => (
                <div key={idx} className="border border-gray-200 p-3">
                  <div className="flex justify-between items-start mb-2">
                    <div className="flex-1">
                      <h3 className="text-sm font-semibold text-gray-900">{pattern.pattern}</h3>
                      <p className="text-xs text-gray-600 mt-1">{pattern.description}</p>
                    </div>
                    <span className={`px-2 py-1 text-xs font-medium ${getRiskBadge(pattern.severity)}`}>
                      {pattern.severity}
                    </span>
                  </div>
                  <div className="grid grid-cols-3 gap-2 mt-2 pt-2 border-t border-gray-200">
                    <div>
                      <div className="text-xs text-gray-500">Occurrences</div>
                      <div className="text-sm font-semibold text-gray-900">{pattern.occurrences}</div>
                    </div>
                    <div>
                      <div className="text-xs text-gray-500">Time Period</div>
                      <div className="text-sm font-semibold text-gray-900">{pattern.period}</div>
                    </div>
                    <div>
                      <div className="text-xs text-gray-500">Affected Entities</div>
                      <div className="text-sm font-semibold text-gray-900">{pattern.entities.length}</div>
                    </div>
                  </div>
                  <div className="mt-2">
                    <div className="text-xs text-gray-600">Entities: {pattern.entities.join(', ')}</div>
                  </div>
                  <div className="mt-2 flex gap-2">
                    <button className="px-3 py-1 bg-blue-600 text-white text-xs font-medium hover:bg-blue-700">
                      Investigate
                    </button>
                    <button className="px-3 py-1 bg-white border border-gray-300 text-xs font-medium text-gray-700 hover:bg-gray-50">
                      View Transactions
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'sanctions' && (
          <div className="space-y-3">
            <h2 className="text-sm font-semibold text-gray-900 mb-3">Sanctions Screening Results</h2>
            <p className="text-xs text-gray-600 mb-3">
              Real-time screening against OFAC, UN, EU, and RBZ sanctions lists
            </p>

            {sanctionedEntities.length > 0 ? (
              <div className="space-y-3">
                {sanctionedEntities.map((entity, idx) => (
                  <div key={idx} className="border border-red-200 bg-red-50 p-3">
                    <div className="flex justify-between items-start mb-2">
                      <div>
                        <h3 className="text-sm font-semibold text-red-900">{entity.entity}</h3>
                        <p className="text-xs text-red-700 mt-1">{entity.country}</p>
                      </div>
                      <span className="px-2 py-1 text-xs font-medium bg-red-100 text-red-800 border border-red-200">
                        {entity.status}
                      </span>
                    </div>
                    <div className="grid grid-cols-4 gap-2 mt-2">
                      <div>
                        <div className="text-xs text-red-700">List</div>
                        <div className="text-sm font-semibold text-red-900">{entity.sanctionList}</div>
                      </div>
                      <div>
                        <div className="text-xs text-red-700">Match Type</div>
                        <div className="text-sm font-semibold text-red-900">{entity.matchType}</div>
                      </div>
                      <div>
                        <div className="text-xs text-red-700">Match Score</div>
                        <div className="text-sm font-semibold text-red-900">{entity.matchScore}%</div>
                      </div>
                      <div>
                        <div className="text-xs text-red-700">Related Transfers</div>
                        <div className="text-sm font-semibold text-red-900">{entity.relatedTransfers}</div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-8 bg-green-50 border border-green-200">
                <p className="text-sm text-green-800">No sanctions matches found in recent transfers</p>
              </div>
            )}

            <div className="mt-4 border border-gray-200 p-3">
              <h3 className="text-sm font-semibold text-gray-900 mb-2">Active Screening Lists</h3>
              <div className="grid grid-cols-2 gap-2">
                {['OFAC SDN', 'UN Sanctions', 'EU Sanctions', 'RBZ Watchlist', 'UK Sanctions', 'PEP Database'].map((list, idx) => (
                  <div key={idx} className="flex items-center justify-between p-2 bg-gray-50 border border-gray-200">
                    <span className="text-xs font-medium text-gray-900">{list}</span>
                    <span className="text-xs text-green-600">✓ Active</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {activeTab === 'analytics' && (
          <div className="space-y-3">
            <h2 className="text-sm font-semibold text-gray-900 mb-3">Wire Transfer Analytics</h2>

            {/* Transfer Volume by Corridor */}
            <div className="border border-gray-200 p-3">
              <h3 className="text-sm font-semibold text-gray-900 mb-3">Top Transfer Corridors (This Month)</h3>
              <div className="space-y-2">
                {[
                  { corridor: 'Zimbabwe → South Africa', volume: '$2.4M', count: 145, risk: 'Low' },
                  { corridor: 'Zimbabwe → China', volume: '$1.8M', count: 67, risk: 'Medium' },
                  { corridor: 'Zimbabwe → UAE', volume: '$1.2M', count: 42, risk: 'High' },
                  { corridor: 'Zimbabwe → UK', volume: '$980K', count: 38, risk: 'Medium' },
                  { corridor: 'Zimbabwe → USA', volume: '$750K', count: 29, risk: 'Low' }
                ].map((corridor, idx) => (
                  <div key={idx} className="flex items-center justify-between p-2 border border-gray-200">
                    <div className="flex-1">
                      <div className="text-xs font-medium text-gray-900">{corridor.corridor}</div>
                      <div className="text-xs text-gray-600">{corridor.count} transfers</div>
                    </div>
                    <div className="text-sm font-bold text-gray-900 mr-4">{corridor.volume}</div>
                    <span className={`px-2 py-0.5 text-xs font-medium ${getRiskBadge(corridor.risk)}`}>
                      {corridor.risk}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Risk Distribution */}
            <div className="grid grid-cols-2 gap-3">
              <div className="border border-gray-200 p-3">
                <h3 className="text-sm font-semibold text-gray-900 mb-2">Risk Distribution</h3>
                <div className="space-y-2">
                  {[
                    { level: 'Critical', count: 8, percentage: 3 },
                    { level: 'High', count: 25, percentage: 10 },
                    { level: 'Medium', count: 89, percentage: 36 },
                    { level: 'Low', count: 125, percentage: 51 }
                  ].map((item, idx) => (
                    <div key={idx}>
                      <div className="flex justify-between text-xs mb-1">
                        <span className="font-medium text-gray-900">{item.level}</span>
                        <span className="text-gray-600">{item.count} ({item.percentage}%)</span>
                      </div>
                      <div className="w-full bg-gray-200 h-2">
                        <div 
                          className={`h-2 ${
                            item.level === 'Critical' ? 'bg-red-500' :
                            item.level === 'High' ? 'bg-orange-500' :
                            item.level === 'Medium' ? 'bg-yellow-500' : 'bg-green-500'
                          }`}
                          style={{ width: `${item.percentage}%` }}
                        ></div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="border border-gray-200 p-3">
                <h3 className="text-sm font-semibold text-gray-900 mb-2">Currency Breakdown</h3>
                <div className="space-y-2">
                  {[
                    { currency: 'USD', amount: '$5.2M', percentage: 62 },
                    { currency: 'GBP', amount: '$1.8M', percentage: 21 },
                    { currency: 'EUR', amount: '$920K', percentage: 11 },
                    { currency: 'ZAR', amount: '$500K', percentage: 6 }
                  ].map((item, idx) => (
                    <div key={idx}>
                      <div className="flex justify-between text-xs mb-1">
                        <span className="font-medium text-gray-900">{item.currency}</span>
                        <span className="text-gray-600">{item.amount}</span>
                      </div>
                      <div className="w-full bg-gray-200 h-2">
                        <div className="h-2 bg-blue-500" style={{ width: `${item.percentage}%` }}></div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* View Details Modal */}
      {showModal && selectedTransfer && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white max-w-4xl w-full max-h-[90vh] overflow-y-auto">
            <div className="sticky top-0 bg-white border-b border-gray-200 p-4 flex justify-between items-center">
              <h2 className="text-lg font-bold text-gray-900">Wire Transfer Details - {selectedTransfer.id}</h2>
              <button 
                onClick={handleCloseModal}
                className="text-gray-400 hover:text-gray-600 text-2xl font-bold"
              >
                ×
              </button>
            </div>

            <div className="p-4 space-y-4">
              {/* Status and Risk Overview */}
              <div className="grid grid-cols-3 gap-3">
                <div className="border border-gray-200 p-3">
                  <div className="text-xs text-gray-600 mb-1">Status</div>
                  <span className={`inline-block px-2 py-1 text-xs font-medium ${getStatusBadge(selectedTransfer.status)}`}>
                    {selectedTransfer.status}
                  </span>
                </div>
                <div className="border border-gray-200 p-3">
                  <div className="text-xs text-gray-600 mb-1">Risk Level</div>
                  <span className={`inline-block px-2 py-1 text-xs font-medium ${getRiskBadge(selectedTransfer.riskLevel)}`}>
                    {selectedTransfer.riskLevel}
                  </span>
                </div>
                <div className="border border-gray-200 p-3">
                  <div className="text-xs text-gray-600 mb-1">Risk Score</div>
                  <div className="text-lg font-bold text-gray-900">{selectedTransfer.riskScore}/100</div>
                </div>
              </div>

              {/* Transaction Details */}
              <div className="border border-gray-200 p-3">
                <h3 className="text-sm font-semibold text-gray-900 mb-3">Transaction Information</h3>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <div className="text-xs text-gray-600">Transaction ID</div>
                    <div className="text-sm font-medium text-gray-900">{selectedTransfer.id}</div>
                  </div>
                  <div>
                    <div className="text-xs text-gray-600">Date & Time</div>
                    <div className="text-sm font-medium text-gray-900">{selectedTransfer.date} {selectedTransfer.time}</div>
                  </div>
                  <div>
                    <div className="text-xs text-gray-600">Amount</div>
                    <div className="text-sm font-bold text-gray-900">{selectedTransfer.currency} {selectedTransfer.amount.toLocaleString()}</div>
                  </div>
                  <div>
                    <div className="text-xs text-gray-600">Purpose</div>
                    <div className="text-sm font-medium text-gray-900">{selectedTransfer.purpose}</div>
                  </div>
                  <div>
                    <div className="text-xs text-gray-600">Reference Number</div>
                    <div className="text-sm font-medium text-gray-900">{selectedTransfer.reference}</div>
                  </div>
                  <div>
                    <div className="text-xs text-gray-600">SWIFT Code</div>
                    <div className="text-sm font-medium text-gray-900">{selectedTransfer.swiftCode}</div>
                  </div>
                </div>
              </div>

              {/* Sender Details */}
              <div className="border border-gray-200 p-3">
                <h3 className="text-sm font-semibold text-gray-900 mb-3">Sender Information</h3>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <div className="text-xs text-gray-600">Name</div>
                    <div className="text-sm font-medium text-gray-900">{selectedTransfer.sender}</div>
                  </div>
                  <div>
                    <div className="text-xs text-gray-600">Account Number</div>
                    <div className="text-sm font-medium text-gray-900">{selectedTransfer.senderAccount}</div>
                  </div>
                  <div>
                    <div className="text-xs text-gray-600">Bank</div>
                    <div className="text-sm font-medium text-gray-900">{selectedTransfer.senderBank}</div>
                  </div>
                  <div>
                    <div className="text-xs text-gray-600">Country</div>
                    <div className="text-sm font-medium text-gray-900">{selectedTransfer.senderCountry}</div>
                  </div>
                  <div className="col-span-2">
                    <div className="text-xs text-gray-600">Address</div>
                    <div className="text-sm font-medium text-gray-900">{selectedTransfer.senderAddress}</div>
                  </div>
                </div>
              </div>

              {/* Receiver Details */}
              <div className="border border-gray-200 p-3">
                <h3 className="text-sm font-semibold text-gray-900 mb-3">Receiver Information</h3>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <div className="text-xs text-gray-600">Name</div>
                    <div className="text-sm font-medium text-gray-900">{selectedTransfer.receiver}</div>
                  </div>
                  <div>
                    <div className="text-xs text-gray-600">Account Number</div>
                    <div className="text-sm font-medium text-gray-900">{selectedTransfer.receiverAccount}</div>
                  </div>
                  <div>
                    <div className="text-xs text-gray-600">Bank</div>
                    <div className="text-sm font-medium text-gray-900">{selectedTransfer.receiverBank}</div>
                  </div>
                  <div>
                    <div className="text-xs text-gray-600">Country</div>
                    <div className="text-sm font-medium text-gray-900">{selectedTransfer.receiverCountry}</div>
                  </div>
                  <div className="col-span-2">
                    <div className="text-xs text-gray-600">Address</div>
                    <div className="text-sm font-medium text-gray-900">{selectedTransfer.receiverAddress}</div>
                  </div>
                </div>
              </div>

              {/* Intermediary Bank */}
              <div className="border border-gray-200 p-3">
                <h3 className="text-sm font-semibold text-gray-900 mb-3">Routing Information</h3>
                <div>
                  <div className="text-xs text-gray-600">Intermediary Bank</div>
                  <div className="text-sm font-medium text-gray-900">{selectedTransfer.intermediaryBank}</div>
                </div>
              </div>

              {/* Risk Flags */}
              <div className="border border-gray-200 p-3">
                <h3 className="text-sm font-semibold text-gray-900 mb-3">Risk Flags</h3>
                <div className="flex flex-wrap gap-2">
                  {selectedTransfer.flags.map((flag, idx) => (
                    <span key={idx} className="px-2 py-1 bg-red-100 text-red-800 text-xs font-medium border border-red-200">
                      {flag}
                    </span>
                  ))}
                </div>
              </div>

              {/* Analyst Notes */}
              <div className="border border-gray-200 p-3">
                <h3 className="text-sm font-semibold text-gray-900 mb-3">Analyst Review</h3>
                <div className="mb-2">
                  <div className="text-xs text-gray-600">Assigned Analyst</div>
                  <div className="text-sm font-medium text-gray-900">{selectedTransfer.analyst}</div>
                </div>
                <div>
                  <div className="text-xs text-gray-600">Notes</div>
                  <div className="text-sm text-gray-900 mt-1">{selectedTransfer.notes}</div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex gap-2 pt-3 border-t border-gray-200">
                <button className="px-4 py-2 bg-red-600 text-white text-xs font-medium hover:bg-red-700">
                  Block Transfer
                </button>
                <button className="px-4 py-2 bg-orange-600 text-white text-xs font-medium hover:bg-orange-700">
                  Escalate
                </button>
                <button className="px-4 py-2 bg-green-600 text-white text-xs font-medium hover:bg-green-700">
                  Approve Transfer
                </button>
                <button className="px-4 py-2 bg-blue-600 text-white text-xs font-medium hover:bg-blue-700">
                  Request More Info
                </button>
                <button 
                  onClick={handleCloseModal}
                  className="px-4 py-2 bg-white border border-gray-300 text-xs font-medium text-gray-700 hover:bg-gray-50 ml-auto"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default WireTransferMonitoring;

