import { useState } from 'react';

const NetworkAnalysis = () => {
  const [activeTab, setActiveTab] = useState('overview');
  const [selectedNetwork, setSelectedNetwork] = useState(null);
  const [showModal, setShowModal] = useState(false);

  // Sample network data with Zimbabwean context
  const [networks] = useState([
    {
      id: 'NET-2024-001',
      name: 'Nhaka Group Network',
      centerEntity: 'Nhaka Enterprises',
      entityCount: 8,
      transactionCount: 247,
      totalVolume: 4200000,
      riskScore: 87,
      riskLevel: 'Critical',
      flags: ['Circular Transactions', 'Common Ownership', 'Layering Pattern'],
      entities: [
        'Nhaka Enterprises',
        'Chipo Trading',
        'Tendai Import Export',
        'Nhaka Holdings Ltd',
        'Farai Wholesale',
        'Rudo Properties',
        'Moyo Investments',
        'Kwame Logistics'
      ],
      relationships: [
        { from: 'Nhaka Enterprises', to: 'Chipo Trading', type: 'Ownership', percentage: 75 },
        { from: 'Nhaka Enterprises', to: 'Tendai Import Export', type: 'Director', name: 'Tendai Nhaka' },
        { from: 'Chipo Trading', to: 'Nhaka Holdings Ltd', type: 'Subsidiary', percentage: 100 },
        { from: 'Nhaka Holdings Ltd', to: 'Farai Wholesale', type: 'Ownership', percentage: 60 },
        { from: 'Tendai Import Export', to: 'Rudo Properties', type: 'Director', name: 'Rudo Nhaka' },
        { from: 'Moyo Investments', to: 'Kwame Logistics', type: 'Ownership', percentage: 80 }
      ],
      transactions: [
        { from: 'Nhaka Enterprises', to: 'Chipo Trading', amount: 450000, frequency: 23 },
        { from: 'Chipo Trading', to: 'Nhaka Holdings Ltd', amount: 380000, frequency: 18 },
        { from: 'Nhaka Holdings Ltd', to: 'Farai Wholesale', amount: 320000, frequency: 15 },
        { from: 'Farai Wholesale', to: 'Nhaka Enterprises', amount: 280000, frequency: 12 }
      ],
      commonDirectors: ['Tendai Nhaka', 'Rudo Nhaka', 'Chipo Nhaka'],
      commonAddresses: ['789 Kwame Nkrumah Ave, Harare'],
      commonBanks: ['CBZ Bank', 'Steward Bank'],
      detectedDate: '2024-10-25'
    },
    {
      id: 'NET-2024-002',
      name: 'Cross-Border Shell Network',
      centerEntity: 'Dubai Trading Hub',
      entityCount: 12,
      transactionCount: 156,
      totalVolume: 8500000,
      riskScore: 94,
      riskLevel: 'Critical',
      flags: ['Shell Companies', 'High-Risk Jurisdictions', 'Trade-Based ML'],
      entities: [
        'Dubai Trading Hub',
        'Shanghai Imports Ltd',
        'Mumbai Exports Co',
        'Harare Distribution',
        'Singapore Holding',
        'Cyprus Trading',
        'BVI Investments',
        'Mauritius Finance'
      ],
      relationships: [
        { from: 'Dubai Trading Hub', to: 'Shanghai Imports Ltd', type: 'Trade Partner' },
        { from: 'Shanghai Imports Ltd', to: 'Mumbai Exports Co', type: 'Trade Partner' },
        { from: 'Mumbai Exports Co', to: 'Harare Distribution', type: 'Supplier' },
        { from: 'Singapore Holding', to: 'Cyprus Trading', type: 'Ownership', percentage: 100 },
        { from: 'Cyprus Trading', to: 'BVI Investments', type: 'Ownership', percentage: 100 }
      ],
      transactions: [],
      commonDirectors: ['Unknown Beneficial Owner'],
      commonAddresses: ['Multiple offshore jurisdictions'],
      commonBanks: ['Various international banks'],
      detectedDate: '2024-10-22'
    },
    {
      id: 'NET-2024-003',
      name: 'Family Business Network',
      centerEntity: 'Moyo Family Trust',
      entityCount: 6,
      transactionCount: 89,
      totalVolume: 1200000,
      riskScore: 45,
      riskLevel: 'Medium',
      flags: ['Family Relationship', 'Regular Business Pattern'],
      entities: [
        'Moyo Family Trust',
        'Tendai Moyo Personal',
        'Moyo Retail Store',
        'Moyo Transport',
        'Moyo Construction',
        'Moyo Farms'
      ],
      relationships: [
        { from: 'Moyo Family Trust', to: 'Tendai Moyo Personal', type: 'Beneficiary' },
        { from: 'Tendai Moyo Personal', to: 'Moyo Retail Store', type: 'Owner', percentage: 100 },
        { from: 'Tendai Moyo Personal', to: 'Moyo Transport', type: 'Owner', percentage: 100 },
        { from: 'Moyo Family Trust', to: 'Moyo Construction', type: 'Ownership', percentage: 70 }
      ],
      transactions: [],
      commonDirectors: ['Tendai Moyo', 'Rudo Moyo', 'Chipo Moyo'],
      commonAddresses: ['45 Robert Mugabe Road, Harare'],
      commonBanks: ['CABS', 'NMB Bank'],
      detectedDate: '2024-10-20'
    }
  ]);

  const [entitySearch, setEntitySearch] = useState('');

  const getRiskBadge = (level) => {
    const badges = {
      'Critical': 'bg-red-100 text-red-800 border border-red-200',
      'High': 'bg-orange-100 text-orange-800 border border-orange-200',
      'Medium': 'bg-yellow-100 text-yellow-800 border border-yellow-200',
      'Low': 'bg-green-100 text-green-800 border border-green-200'
    };
    return badges[level] || 'bg-gray-100 text-gray-800';
  };

  const handleViewNetwork = (network) => {
    setSelectedNetwork(network);
    setShowModal(true);
  };

  const handleCloseModal = () => {
    setShowModal(false);
    setSelectedNetwork(null);
  };

  return (
    <div className="p-3">
      <div className="mb-4">
        <h1 className="text-xl font-bold text-gray-900">Network Analysis - Related Party Detection</h1>
        <p className="text-xs text-gray-600 mt-1">Identify and analyze relationships between entities to detect potential money laundering networks</p>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-3 mb-4">
        <div className="bg-white p-3 border border-gray-200">
          <div className="text-xs text-gray-600">Active Networks</div>
          <div className="text-2xl font-bold text-gray-900">47</div>
          <div className="text-xs text-red-600 mt-1">12 high risk</div>
        </div>
        <div className="bg-white p-3 border border-gray-200">
          <div className="text-xs text-gray-600">Entities Monitored</div>
          <div className="text-2xl font-bold text-gray-900">342</div>
          <div className="text-xs text-gray-600 mt-1">Across all networks</div>
        </div>
        <div className="bg-white p-3 border border-gray-200">
          <div className="text-xs text-gray-600">Common Ownership</div>
          <div className="text-2xl font-bold text-orange-600">28</div>
          <div className="text-xs text-orange-600 mt-1">Detected patterns</div>
        </div>
        <div className="bg-white p-3 border border-gray-200">
          <div className="text-xs text-gray-600">Network Volume</div>
          <div className="text-2xl font-bold text-gray-900">$18.2M</div>
          <div className="text-xs text-gray-600 mt-1">This month</div>
        </div>
      </div>

      {/* Tabs */}
      <div className="border-b border-gray-200 mb-3">
        <div className="flex space-x-1">
          {['overview', 'relationships', 'visualization', 'analytics'].map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`py-2 px-4 text-xs font-medium border-b-2 transition-colors ${
                activeTab === tab
                  ? 'border-blue-500 text-blue-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              }`}
            >
              {tab === 'overview' && 'Network Overview'}
              {tab === 'relationships' && 'Relationship Mapping'}
              {tab === 'visualization' && 'Network Visualization'}
              {tab === 'analytics' && 'Risk Analytics'}
            </button>
          ))}
        </div>
      </div>

      {/* Tab Content */}
      <div className="bg-white border border-gray-200 p-3">
        {activeTab === 'overview' && (
          <div className="space-y-3">
            <div className="flex justify-between items-center mb-3">
              <h2 className="text-sm font-semibold text-gray-900">Detected Networks</h2>
              <div className="flex gap-2">
                <input
                  type="text"
                  placeholder="Search entity..."
                  value={entitySearch}
                  onChange={(e) => setEntitySearch(e.target.value)}
                  className="px-3 py-1.5 border border-gray-300 text-xs"
                />
                <button className="px-4 py-1.5 bg-blue-600 text-white text-xs font-medium hover:bg-blue-700">
                  New Analysis
                </button>
              </div>
            </div>

            <div className="space-y-3">
              {networks.map((network) => (
                <div key={network.id} className="border border-gray-200 p-3 hover:bg-gray-50">
                  <div className="flex justify-between items-start mb-2">
                    <div className="flex-1">
                      <div className="flex items-center gap-2">
                        <h3 className="text-sm font-semibold text-gray-900">{network.name}</h3>
                        <span className={`px-2 py-0.5 text-xs font-medium ${getRiskBadge(network.riskLevel)}`}>
                          {network.riskLevel} Risk
                        </span>
                      </div>
                      <div className="text-xs text-gray-600 mt-1">
                        Network ID: {network.id} • Center: {network.centerEntity} • Detected: {network.detectedDate}
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-lg font-bold text-gray-900">{network.riskScore}</div>
                      <div className="text-xs text-gray-600">Risk Score</div>
                    </div>
                  </div>

                  <div className="grid grid-cols-4 gap-3 mb-2 pt-2 border-t border-gray-200">
                    <div>
                      <div className="text-xs text-gray-500">Entities</div>
                      <div className="text-sm font-semibold text-gray-900">{network.entityCount}</div>
                    </div>
                    <div>
                      <div className="text-xs text-gray-500">Transactions</div>
                      <div className="text-sm font-semibold text-gray-900">{network.transactionCount}</div>
                    </div>
                    <div>
                      <div className="text-xs text-gray-500">Total Volume</div>
                      <div className="text-sm font-semibold text-gray-900">${(network.totalVolume / 1000000).toFixed(1)}M</div>
                    </div>
                    <div>
                      <div className="text-xs text-gray-500">Common Directors</div>
                      <div className="text-sm font-semibold text-gray-900">{network.commonDirectors.length}</div>
                    </div>
                  </div>

                  <div className="mb-2">
                    <div className="text-xs text-gray-600 mb-1">Risk Flags:</div>
                    <div className="flex flex-wrap gap-1">
                      {network.flags.map((flag, idx) => (
                        <span key={idx} className="px-2 py-0.5 bg-red-100 text-red-800 text-xs border border-red-200">
                          {flag}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="flex gap-2 pt-2 border-t border-gray-200">
                    <button 
                      onClick={() => handleViewNetwork(network)}
                      className="px-3 py-1 bg-blue-600 text-white text-xs font-medium hover:bg-blue-700"
                    >
                      View Network
                    </button>
                    <button className="px-3 py-1 bg-white border border-gray-300 text-xs font-medium text-gray-700 hover:bg-gray-50">
                      Visualize
                    </button>
                    <button className="px-3 py-1 bg-white border border-gray-300 text-xs font-medium text-gray-700 hover:bg-gray-50">
                      Export Report
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'relationships' && (
          <div className="space-y-3">
            <h2 className="text-sm font-semibold text-gray-900 mb-3">Relationship Types</h2>
            <p className="text-xs text-gray-600 mb-3">
              Common relationship patterns detected in the network analysis system
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {[
                {
                  type: 'Ownership Relationships',
                  count: 145,
                  description: 'Direct or indirect ownership links between entities',
                  examples: ['Shareholding', 'Subsidiary', 'Parent Company'],
                  risk: 'High'
                },
                {
                  type: 'Directorship',
                  count: 89,
                  description: 'Common directors or officers across multiple entities',
                  examples: ['Board Members', 'Executives', 'Authorized Signatories'],
                  risk: 'Medium'
                },
                {
                  type: 'Transaction Patterns',
                  count: 234,
                  description: 'Recurring transaction relationships between entities',
                  examples: ['Circular Transactions', 'Layering', 'Regular Transfers'],
                  risk: 'Critical'
                },
                {
                  type: 'Family Relationships',
                  count: 67,
                  description: 'Family members controlling multiple entities',
                  examples: ['Spouse', 'Siblings', 'Parent-Child'],
                  risk: 'Medium'
                },
                {
                  type: 'Address Sharing',
                  count: 52,
                  description: 'Multiple entities registered at same address',
                  examples: ['Common Office', 'PO Box', 'Residential Address'],
                  risk: 'High'
                },
                {
                  type: 'Banking Relationships',
                  count: 98,
                  description: 'Entities using same bank accounts or facilities',
                  examples: ['Joint Accounts', 'Common Signatory', 'Linked Accounts'],
                  risk: 'High'
                }
              ].map((rel, idx) => (
                <div key={idx} className="border border-gray-200 p-3">
                  <div className="flex justify-between items-start mb-2">
                    <h3 className="text-sm font-semibold text-gray-900">{rel.type}</h3>
                    <span className={`px-2 py-0.5 text-xs font-medium ${getRiskBadge(rel.risk)}`}>
                      {rel.risk}
                    </span>
                  </div>
                  <p className="text-xs text-gray-600 mb-2">{rel.description}</p>
                  <div className="mb-2">
                    <div className="text-xs text-gray-500 mb-1">Common Examples:</div>
                    <div className="flex flex-wrap gap-1">
                      {rel.examples.map((ex, i) => (
                        <span key={i} className="px-2 py-0.5 bg-gray-100 text-gray-700 text-xs">
                          {ex}
                        </span>
                      ))}
                    </div>
                  </div>
                  <div className="pt-2 border-t border-gray-200">
                    <div className="text-xs text-gray-600">Detected Instances: <span className="font-semibold text-gray-900">{rel.count}</span></div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'visualization' && (
          <div className="space-y-3">
            <h2 className="text-sm font-semibold text-gray-900 mb-3">Network Visualization</h2>
            <p className="text-xs text-gray-600 mb-3">
              Interactive network graph showing entity relationships and transaction flows
            </p>

            {/* Simplified Network Diagram */}
            <div className="border border-gray-200 p-6 bg-gray-50">
              <div className="text-center mb-4">
                <div className="text-sm font-semibold text-gray-700">Nhaka Group Network Diagram</div>
                <div className="text-xs text-gray-500">8 entities, 6 ownership links, 4 circular transactions</div>
              </div>

              <div className="flex flex-col items-center space-y-4">
                {/* Center Entity */}
                <div className="relative">
                  <div className="w-32 h-32 bg-red-500 text-white flex items-center justify-center font-bold text-xs text-center p-2">
                    Nhaka Enterprises<br/>(Center)
                  </div>
                </div>

                {/* Connected Entities - First Level */}
                <div className="flex justify-center gap-8">
                  {['Chipo Trading', 'Tendai Import', 'Nhaka Holdings'].map((entity, idx) => (
                    <div key={idx} className="flex flex-col items-center">
                      <div className="w-2 h-8 bg-gray-400"></div>
                      <div className="w-24 h-24 bg-orange-500 text-white flex items-center justify-center font-bold text-xs text-center p-2">
                        {entity}
                      </div>
                    </div>
                  ))}
                </div>

                {/* Second Level */}
                <div className="flex justify-center gap-12">
                  {['Farai Wholesale', 'Rudo Properties', 'Moyo Investments'].map((entity, idx) => (
                    <div key={idx} className="flex flex-col items-center">
                      <div className="w-2 h-8 bg-gray-400"></div>
                      <div className="w-20 h-20 bg-yellow-500 text-white flex items-center justify-center font-bold text-xs text-center p-2">
                        {entity}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-6 grid grid-cols-3 gap-2">
                <div className="flex items-center gap-2 text-xs">
                  <div className="w-4 h-4 bg-red-500"></div>
                  <span>Central Entity</span>
                </div>
                <div className="flex items-center gap-2 text-xs">
                  <div className="w-4 h-4 bg-orange-500"></div>
                  <span>Direct Connection</span>
                </div>
                <div className="flex items-center gap-2 text-xs">
                  <div className="w-4 h-4 bg-yellow-500"></div>
                  <span>Indirect Connection</span>
                </div>
              </div>
            </div>

            <div className="bg-blue-50 border border-blue-200 p-3">
              <div className="text-xs font-semibold text-blue-900 mb-1">Network Analysis Insights</div>
              <ul className="text-xs text-blue-800 space-y-1">
                <li>• Circular transaction pattern detected: Nhaka → Chipo → Holdings → Farai → Nhaka</li>
                <li>• Common ownership: Tendai Nhaka controls 4 entities directly or indirectly</li>
                <li>• Shared address: 789 Kwame Nkrumah Ave used by 3 entities</li>
                <li>• Banking pattern: All entities maintain accounts at CBZ Bank</li>
              </ul>
            </div>
          </div>
        )}

        {activeTab === 'analytics' && (
          <div className="space-y-3">
            <h2 className="text-sm font-semibold text-gray-900 mb-3">Network Risk Analytics</h2>

            {/* Risk Distribution */}
            <div className="border border-gray-200 p-3">
              <h3 className="text-sm font-semibold text-gray-900 mb-3">Network Risk Distribution</h3>
              <div className="space-y-2">
                {[
                  { level: 'Critical', count: 12, percentage: 26, color: 'bg-red-500' },
                  { level: 'High', count: 18, percentage: 38, color: 'bg-orange-500' },
                  { level: 'Medium', count: 11, percentage: 23, color: 'bg-yellow-500' },
                  { level: 'Low', count: 6, percentage: 13, color: 'bg-green-500' }
                ].map((item, idx) => (
                  <div key={idx}>
                    <div className="flex justify-between text-xs mb-1">
                      <span className="font-medium text-gray-900">{item.level} Risk Networks</span>
                      <span className="text-gray-600">{item.count} ({item.percentage}%)</span>
                    </div>
                    <div className="w-full bg-gray-200 h-2">
                      <div className={`h-2 ${item.color}`} style={{ width: `${item.percentage}%` }}></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Top Risk Indicators */}
            <div className="grid grid-cols-2 gap-3">
              <div className="border border-gray-200 p-3">
                <h3 className="text-xs font-semibold text-gray-700 mb-2">Top Risk Indicators</h3>
                <div className="space-y-1">
                  {[
                    { indicator: 'Circular Transactions', count: 23 },
                    { indicator: 'Offshore Entities', count: 18 },
                    { indicator: 'Shell Companies', count: 15 },
                    { indicator: 'Common Ownership', count: 28 }
                  ].map((item, idx) => (
                    <div key={idx} className="flex justify-between text-xs">
                      <span className="text-gray-700">{item.indicator}</span>
                      <span className="font-semibold text-red-600">{item.count}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="border border-gray-200 p-3">
                <h3 className="text-xs font-semibold text-gray-700 mb-2">Detection Methods</h3>
                <div className="space-y-1">
                  {[
                    { method: 'Graph Analysis', effectiveness: 92 },
                    { method: 'Pattern Matching', effectiveness: 87 },
                    { method: 'ML Clustering', effectiveness: 84 },
                    { method: 'Rule-Based', effectiveness: 78 }
                  ].map((item, idx) => (
                    <div key={idx}>
                      <div className="flex justify-between text-xs mb-1">
                        <span className="text-gray-700">{item.method}</span>
                        <span className="text-gray-600">{item.effectiveness}%</span>
                      </div>
                      <div className="w-full bg-gray-200 h-1">
                        <div className="h-1 bg-blue-500" style={{ width: `${item.effectiveness}%` }}></div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* View Network Modal */}
      {showModal && selectedNetwork && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white max-w-4xl w-full max-h-[90vh] overflow-y-auto">
            <div className="sticky top-0 bg-white border-b border-gray-200 p-4 flex justify-between items-center">
              <h2 className="text-lg font-bold text-gray-900">Network Details - {selectedNetwork.id}</h2>
              <button 
                onClick={handleCloseModal}
                className="text-gray-400 hover:text-gray-600 text-2xl font-bold"
              >
                ×
              </button>
            </div>

            <div className="p-4 space-y-4">
              {/* Network Overview */}
              <div className="grid grid-cols-3 gap-3">
                <div className="border border-gray-200 p-3">
                  <div className="text-xs text-gray-600 mb-1">Network Name</div>
                  <div className="text-sm font-semibold text-gray-900">{selectedNetwork.name}</div>
                </div>
                <div className="border border-gray-200 p-3">
                  <div className="text-xs text-gray-600 mb-1">Risk Level</div>
                  <span className={`inline-block px-2 py-1 text-xs font-medium ${getRiskBadge(selectedNetwork.riskLevel)}`}>
                    {selectedNetwork.riskLevel}
                  </span>
                </div>
                <div className="border border-gray-200 p-3">
                  <div className="text-xs text-gray-600 mb-1">Risk Score</div>
                  <div className="text-lg font-bold text-gray-900">{selectedNetwork.riskScore}/100</div>
                </div>
              </div>

              {/* Entities */}
              <div className="border border-gray-200 p-3">
                <h3 className="text-sm font-semibold text-gray-900 mb-3">Network Entities ({selectedNetwork.entityCount})</h3>
                <div className="grid grid-cols-4 gap-2">
                  {selectedNetwork.entities.map((entity, idx) => (
                    <div key={idx} className="p-2 bg-blue-50 border border-blue-200 text-xs font-medium text-blue-900">
                      {entity}
                    </div>
                  ))}
                </div>
              </div>

              {/* Relationships */}
              <div className="border border-gray-200 p-3">
                <h3 className="text-sm font-semibold text-gray-900 mb-3">Relationships</h3>
                <div className="space-y-2">
                  {selectedNetwork.relationships.map((rel, idx) => (
                    <div key={idx} className="flex items-center gap-2 text-xs border-b border-gray-200 pb-2">
                      <span className="font-medium text-gray-900">{rel.from}</span>
                      <span className="text-gray-500">→</span>
                      <span className="font-medium text-gray-900">{rel.to}</span>
                      <span className="px-2 py-0.5 bg-purple-100 text-purple-800">{rel.type}</span>
                      {rel.percentage && <span className="text-gray-600">{rel.percentage}%</span>}
                      {rel.name && <span className="text-gray-600">via {rel.name}</span>}
                    </div>
                  ))}
                </div>
              </div>

              {/* Common Attributes */}
              <div className="grid grid-cols-3 gap-3">
                <div className="border border-gray-200 p-3">
                  <h3 className="text-xs font-semibold text-gray-700 mb-2">Common Directors</h3>
                  <div className="space-y-1">
                    {selectedNetwork.commonDirectors.map((director, idx) => (
                      <div key={idx} className="text-xs text-gray-900">{director}</div>
                    ))}
                  </div>
                </div>
                <div className="border border-gray-200 p-3">
                  <h3 className="text-xs font-semibold text-gray-700 mb-2">Common Addresses</h3>
                  <div className="space-y-1">
                    {selectedNetwork.commonAddresses.map((address, idx) => (
                      <div key={idx} className="text-xs text-gray-900">{address}</div>
                    ))}
                  </div>
                </div>
                <div className="border border-gray-200 p-3">
                  <h3 className="text-xs font-semibold text-gray-700 mb-2">Common Banks</h3>
                  <div className="space-y-1">
                    {selectedNetwork.commonBanks.map((bank, idx) => (
                      <div key={idx} className="text-xs text-gray-900">{bank}</div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Risk Flags */}
              <div className="border border-gray-200 p-3">
                <h3 className="text-sm font-semibold text-gray-900 mb-3">Risk Flags</h3>
                <div className="flex flex-wrap gap-2">
                  {selectedNetwork.flags.map((flag, idx) => (
                    <span key={idx} className="px-2 py-1 bg-red-100 text-red-800 text-xs font-medium border border-red-200">
                      {flag}
                    </span>
                  ))}
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex gap-2 pt-3 border-t border-gray-200">
                <button className="px-4 py-2 bg-red-600 text-white text-xs font-medium hover:bg-red-700">
                  Flag Network
                </button>
                <button className="px-4 py-2 bg-orange-600 text-white text-xs font-medium hover:bg-orange-700">
                  Create Alert
                </button>
                <button className="px-4 py-2 bg-blue-600 text-white text-xs font-medium hover:bg-blue-700">
                  Generate Report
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

export default NetworkAnalysis;

