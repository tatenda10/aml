import { useState } from 'react';

const TradeBasedML = () => {
  const [activeTab, setActiveTab] = useState('monitoring');
  const [selectedTrade, setSelectedTrade] = useState(null);
  const [showModal, setShowModal] = useState(false);

  // Sample trade data with Zimbabwean context
  const [trades] = useState([
    {
      id: 'TR-2024-001',
      date: '2024-10-28',
      time: '10:15:42',
      importer: 'Nhaka Enterprises',
      importerAddress: '789 Kwame Nkrumah Ave, Harare, Zimbabwe',
      importerTIN: 'TIN-ZW-123456',
      exporter: 'Shanghai Machinery Ltd',
      exporterCountry: 'China',
      exporterAddress: '456 Industrial Park, Shanghai, China',
      commodity: 'Industrial Machinery',
      hsCode: 'HS-8479.89',
      declaredValue: 450000,
      marketValue: 280000,
      quantity: '12 units',
      weight: '24,000 kg',
      portOfEntry: 'Beitbridge Border Post',
      invoiceNumber: 'INV-SH-2024-891',
      billOfLading: 'BOL-CN-ZW-4567',
      variance: 61,
      riskScore: 94,
      riskLevel: 'Critical',
      flags: ['Over-Invoicing', 'First Time Trade', 'High Risk Country'],
      status: 'Under Investigation',
      analyst: 'Chipo Mutasa',
      notes: 'Declared value significantly exceeds market rate for similar machinery. First-time trade relationship with exporter. Requesting additional documentation and inspection.'
    },
    {
      id: 'TR-2024-002',
      date: '2024-10-27',
      importer: 'Chipo Trading',
      exporter: 'Dubai Gold Refinery',
      exporterCountry: 'UAE',
      commodity: 'Gold Bars',
      declaredValue: 1200000,
      marketValue: 1150000,
      quantity: '25 kg',
      variance: 4,
      riskScore: 72,
      riskLevel: 'High',
      flags: ['Precious Metals', 'High Value', 'High Risk Jurisdiction'],
      status: 'Under Review'
    },
    {
      id: 'TR-2024-003',
      date: '2024-10-27',
      importer: 'Tendai Import Export',
      exporter: 'Mumbai Textiles Co',
      exporterCountry: 'India',
      commodity: 'Cotton Textiles',
      declaredValue: 85000,
      marketValue: 120000,
      quantity: '5000 meters',
      variance: -29,
      riskScore: 78,
      riskLevel: 'High',
      flags: ['Under-Invoicing', 'Price Anomaly'],
      status: 'Escalated'
    },
    {
      id: 'TR-2024-004',
      date: '2024-10-26',
      importer: 'Rudo Wholesale',
      exporter: 'SA Beverages Ltd',
      exporterCountry: 'South Africa',
      commodity: 'Beverages',
      declaredValue: 45000,
      marketValue: 46500,
      quantity: '2000 cases',
      variance: -3,
      riskScore: 28,
      riskLevel: 'Low',
      flags: ['Regular Trade Partner'],
      status: 'Cleared'
    }
  ]);

  const [redFlags] = useState([
    {
      type: 'Over-Invoicing',
      description: 'Declared value significantly exceeds market value',
      severity: 'Critical',
      detectedCases: 8,
      avgVariance: '+58%',
      commonCommodities: ['Machinery', 'Electronics', 'Vehicles']
    },
    {
      type: 'Under-Invoicing',
      description: 'Declared value significantly below market value',
      severity: 'High',
      detectedCases: 12,
      avgVariance: '-34%',
      commonCommodities: ['Textiles', 'Precious Metals', 'Minerals']
    },
    {
      type: 'Phantom Shipping',
      description: 'No corresponding shipping documentation',
      severity: 'Critical',
      detectedCases: 3,
      avgVariance: 'N/A',
      commonCommodities: ['Electronics', 'Luxury Goods']
    },
    {
      type: 'Multiple Invoicing',
      description: 'Same shipment invoiced multiple times',
      severity: 'High',
      detectedCases: 5,
      avgVariance: 'N/A',
      commonCommodities: ['Agricultural Products', 'Minerals']
    }
  ]);

  const [commodityAnalysis] = useState([
    { commodity: 'Gold & Precious Metals', trades: 45, avgValue: '$980K', riskScore: 85, trend: 'up' },
    { commodity: 'Machinery & Equipment', trades: 38, avgValue: '$340K', riskScore: 72, trend: 'up' },
    { commodity: 'Textiles & Clothing', trades: 67, avgValue: '$120K', riskScore: 65, trend: 'stable' },
    { commodity: 'Electronics', trades: 52, avgValue: '$180K', riskScore: 68, trend: 'down' },
    { commodity: 'Agricultural Products', trades: 89, avgValue: '$85K', riskScore: 42, trend: 'stable' }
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
      'Under Investigation': 'bg-red-100 text-red-800 border border-red-200',
      'Under Review': 'bg-blue-100 text-blue-800 border border-blue-200',
      'Escalated': 'bg-orange-100 text-orange-800 border border-orange-200',
      'Cleared': 'bg-green-100 text-green-800 border border-green-200'
    };
    return badges[status] || 'bg-gray-100 text-gray-800';
  };

  const handleViewDetails = (trade) => {
    setSelectedTrade(trade);
    setShowModal(true);
  };

  const handleCloseModal = () => {
    setShowModal(false);
    setSelectedTrade(null);
  };

  return (
    <div className="p-3">
      <div className="mb-4">
        <h1 className="text-xl font-bold text-gray-900">Trade-Based Money Laundering (TBML)</h1>
        <p className="text-xs text-gray-600 mt-1">Detection and analysis of trade-based money laundering through invoice manipulation and trade anomalies</p>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-3 mb-4">
        <div className="bg-white p-3 border border-gray-200">
          <div className="text-xs text-gray-600">Trade Transactions</div>
          <div className="text-2xl font-bold text-gray-900">291</div>
          <div className="text-xs text-gray-600 mt-1">This month</div>
        </div>
        <div className="bg-white p-3 border border-gray-200">
          <div className="text-xs text-gray-600">High Risk Trades</div>
          <div className="text-2xl font-bold text-orange-600">28</div>
          <div className="text-xs text-orange-600 mt-1">9.6% of total</div>
        </div>
        <div className="bg-white p-3 border border-gray-200">
          <div className="text-xs text-gray-600">Price Anomalies</div>
          <div className="text-2xl font-bold text-red-600">23</div>
          <div className="text-xs text-red-600 mt-1">Avg variance: 45%</div>
        </div>
        <div className="bg-white p-3 border border-gray-200">
          <div className="text-xs text-gray-600">Potential Loss</div>
          <div className="text-2xl font-bold text-gray-900">$4.2M</div>
          <div className="text-xs text-gray-600 mt-1">From anomalies</div>
        </div>
      </div>

      {/* Tabs */}
      <div className="border-b border-gray-200 mb-3">
        <div className="flex space-x-1">
          {['monitoring', 'redflags', 'commodities', 'analytics'].map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`py-2 px-4 text-xs font-medium border-b-2 transition-colors ${
                activeTab === tab
                  ? 'border-blue-500 text-blue-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              }`}
            >
              {tab === 'monitoring' && 'Trade Monitoring'}
              {tab === 'redflags' && 'Red Flag Indicators'}
              {tab === 'commodities' && 'Commodity Analysis'}
              {tab === 'analytics' && 'Analytics & Trends'}
            </button>
          ))}
        </div>
      </div>

      {/* Tab Content */}
      <div className="bg-white border border-gray-200 p-3">
        {activeTab === 'monitoring' && (
          <div className="space-y-3">
            <div className="flex justify-between items-center mb-3">
              <h2 className="text-sm font-semibold text-gray-900">Recent Trade Transactions</h2>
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
                    <th className="px-3 py-2 text-left text-xs font-medium text-gray-700 uppercase tracking-wider">Trade ID</th>
                    <th className="px-3 py-2 text-left text-xs font-medium text-gray-700 uppercase tracking-wider">Date</th>
                    <th className="px-3 py-2 text-left text-xs font-medium text-gray-700 uppercase tracking-wider">Parties</th>
                    <th className="px-3 py-2 text-left text-xs font-medium text-gray-700 uppercase tracking-wider">Commodity</th>
                    <th className="px-3 py-2 text-left text-xs font-medium text-gray-700 uppercase tracking-wider">Declared Value</th>
                    <th className="px-3 py-2 text-left text-xs font-medium text-gray-700 uppercase tracking-wider">Variance</th>
                    <th className="px-3 py-2 text-left text-xs font-medium text-gray-700 uppercase tracking-wider">Risk Score</th>
                    <th className="px-3 py-2 text-left text-xs font-medium text-gray-700 uppercase tracking-wider">Status</th>
                    <th className="px-3 py-2 text-left text-xs font-medium text-gray-700 uppercase tracking-wider">Actions</th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  {trades.map((trade) => (
                    <tr key={trade.id} className="hover:bg-gray-50">
                      <td className="px-3 py-3 text-xs font-medium text-blue-600">{trade.id}</td>
                      <td className="px-3 py-3 text-xs text-gray-900">{trade.date}</td>
                      <td className="px-3 py-3 text-xs">
                        <div className="font-medium text-gray-900">Importer: {trade.importer}</div>
                        <div className="text-gray-500">Exporter: {trade.exporter}</div>
                        <div className="text-gray-500">Country: {trade.exporterCountry}</div>
                      </td>
                      <td className="px-3 py-3 text-xs">
                        <div className="font-medium text-gray-900">{trade.commodity}</div>
                        <div className="text-gray-500">{trade.quantity}</div>
                      </td>
                      <td className="px-3 py-3 text-xs">
                        <div className="font-semibold text-gray-900">${trade.declaredValue.toLocaleString()}</div>
                        <div className="text-gray-500">Market: ${trade.marketValue.toLocaleString()}</div>
                      </td>
                      <td className="px-3 py-3 text-xs">
                        <span className={`font-bold ${trade.variance > 20 ? 'text-red-600' : trade.variance < -20 ? 'text-orange-600' : 'text-green-600'}`}>
                          {trade.variance > 0 ? '+' : ''}{trade.variance}%
                        </span>
                      </td>
                      <td className="px-3 py-3 text-xs">
                        <div className="flex items-center gap-2">
                          <div className="w-16 bg-gray-200 h-2">
                            <div 
                              className={`h-2 ${
                                trade.riskScore >= 80 ? 'bg-red-500' :
                                trade.riskScore >= 60 ? 'bg-orange-500' :
                                trade.riskScore >= 40 ? 'bg-yellow-500' : 'bg-green-500'
                              }`}
                              style={{ width: `${trade.riskScore}%` }}
                            ></div>
                          </div>
                          <span className="font-medium">{trade.riskScore}</span>
                        </div>
                        <span className={`inline-block px-2 py-0.5 text-xs font-medium mt-1 ${getRiskBadge(trade.riskLevel)}`}>
                          {trade.riskLevel}
                        </span>
                      </td>
                      <td className="px-3 py-3 text-xs">
                        <span className={`inline-block px-2 py-1 text-xs font-medium ${getStatusBadge(trade.status)}`}>
                          {trade.status}
                        </span>
                        <div className="mt-1 space-y-0.5">
                          {trade.flags.map((flag, idx) => (
                            <div key={idx} className="text-xs text-gray-600">• {flag}</div>
                          ))}
                        </div>
                      </td>
                      <td className="px-3 py-3 text-xs">
                        <button 
                          onClick={() => handleViewDetails(trade)}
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

        {activeTab === 'redflags' && (
          <div className="space-y-3">
            <h2 className="text-sm font-semibold text-gray-900 mb-3">TBML Red Flag Indicators</h2>
            <p className="text-xs text-gray-600 mb-3">
              Common indicators of trade-based money laundering detected in import/export transactions
            </p>

            <div className="grid gap-3">
              {redFlags.map((flag, idx) => (
                <div key={idx} className="border border-gray-200 p-3">
                  <div className="flex justify-between items-start mb-2">
                    <div className="flex-1">
                      <h3 className="text-sm font-semibold text-gray-900">{flag.type}</h3>
                      <p className="text-xs text-gray-600 mt-1">{flag.description}</p>
                    </div>
                    <span className={`px-2 py-1 text-xs font-medium ${getRiskBadge(flag.severity)}`}>
                      {flag.severity}
                    </span>
                  </div>
                  <div className="grid grid-cols-3 gap-2 mt-2 pt-2 border-t border-gray-200">
                    <div>
                      <div className="text-xs text-gray-500">Detected Cases</div>
                      <div className="text-sm font-semibold text-gray-900">{flag.detectedCases}</div>
                    </div>
                    <div>
                      <div className="text-xs text-gray-500">Avg Variance</div>
                      <div className="text-sm font-semibold text-gray-900">{flag.avgVariance}</div>
                    </div>
                    <div>
                      <div className="text-xs text-gray-500">Common Commodities</div>
                      <div className="text-sm font-semibold text-gray-900">{flag.commonCommodities.length}</div>
                    </div>
                  </div>
                  <div className="mt-2">
                    <div className="text-xs text-gray-600">Common in: {flag.commonCommodities.join(', ')}</div>
                  </div>
                  <div className="mt-2 flex gap-2">
                    <button className="px-3 py-1 bg-blue-600 text-white text-xs font-medium hover:bg-blue-700">
                      View Cases
                    </button>
                    <button className="px-3 py-1 bg-white border border-gray-300 text-xs font-medium text-gray-700 hover:bg-gray-50">
                      Generate Report
                    </button>
                  </div>
                </div>
              ))}
            </div>

            {/* TBML Detection Methods */}
            <div className="mt-4 border border-gray-200 p-3">
              <h3 className="text-sm font-semibold text-gray-900 mb-2">Detection Methods</h3>
              <div className="grid grid-cols-2 gap-2">
                {[
                  'Price Comparison Analysis',
                  'Quantity Verification',
                  'Shipping Route Analysis',
                  'Commodity Classification Check',
                  'Historical Pattern Matching',
                  'Counterparty Due Diligence'
                ].map((method, idx) => (
                  <div key={idx} className="flex items-center p-2 bg-gray-50 border border-gray-200">
                    <span className="text-green-600 mr-2">✓</span>
                    <span className="text-xs font-medium text-gray-900">{method}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {activeTab === 'commodities' && (
          <div className="space-y-3">
            <h2 className="text-sm font-semibold text-gray-900 mb-3">Commodity Risk Analysis</h2>
            <p className="text-xs text-gray-600 mb-3">
              Analysis of trade patterns and risk levels by commodity type
            </p>

            <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-gray-200">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-3 py-2 text-left text-xs font-medium text-gray-700 uppercase tracking-wider">Commodity</th>
                    <th className="px-3 py-2 text-left text-xs font-medium text-gray-700 uppercase tracking-wider">Trade Count</th>
                    <th className="px-3 py-2 text-left text-xs font-medium text-gray-700 uppercase tracking-wider">Avg Value</th>
                    <th className="px-3 py-2 text-left text-xs font-medium text-gray-700 uppercase tracking-wider">Risk Score</th>
                    <th className="px-3 py-2 text-left text-xs font-medium text-gray-700 uppercase tracking-wider">Trend</th>
                    <th className="px-3 py-2 text-left text-xs font-medium text-gray-700 uppercase tracking-wider">Actions</th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  {commodityAnalysis.map((item, idx) => (
                    <tr key={idx} className="hover:bg-gray-50">
                      <td className="px-3 py-3 text-xs font-medium text-gray-900">{item.commodity}</td>
                      <td className="px-3 py-3 text-xs text-gray-900">{item.trades}</td>
                      <td className="px-3 py-3 text-xs font-semibold text-gray-900">{item.avgValue}</td>
                      <td className="px-3 py-3 text-xs">
                        <div className="flex items-center gap-2">
                          <div className="w-16 bg-gray-200 h-2">
                            <div 
                              className={`h-2 ${
                                item.riskScore >= 80 ? 'bg-red-500' :
                                item.riskScore >= 60 ? 'bg-orange-500' :
                                item.riskScore >= 40 ? 'bg-yellow-500' : 'bg-green-500'
                              }`}
                              style={{ width: `${item.riskScore}%` }}
                            ></div>
                          </div>
                          <span className="font-medium">{item.riskScore}</span>
                        </div>
                      </td>
                      <td className="px-3 py-3 text-xs">
                        {item.trend === 'up' && <span className="text-red-600">↑ Increasing</span>}
                        {item.trend === 'down' && <span className="text-green-600">↓ Decreasing</span>}
                        {item.trend === 'stable' && <span className="text-gray-600">→ Stable</span>}
                      </td>
                      <td className="px-3 py-3 text-xs">
                        <button className="text-blue-600 hover:text-blue-800 font-medium">Analyze</button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* High Risk Trade Partners */}
            <div className="mt-4 border border-gray-200 p-3">
              <h3 className="text-sm font-semibold text-gray-900 mb-2">High Risk Trading Partners</h3>
              <div className="space-y-2">
                {[
                  { partner: 'Shanghai Machinery Ltd', country: 'China', riskFactors: ['Over-invoicing', 'New Partner'], trades: 8 },
                  { partner: 'Dubai Gold Refinery', country: 'UAE', riskFactors: ['High Risk Jurisdiction', 'Precious Metals'], trades: 12 },
                  { partner: 'Mumbai Import Co', country: 'India', riskFactors: ['Under-invoicing', 'Price Variance'], trades: 6 }
                ].map((partner, idx) => (
                  <div key={idx} className="flex items-center justify-between p-2 border border-gray-200">
                    <div className="flex-1">
                      <div className="text-xs font-medium text-gray-900">{partner.partner}</div>
                      <div className="text-xs text-gray-600">{partner.country} • {partner.trades} trades</div>
                      <div className="text-xs text-red-600 mt-1">{partner.riskFactors.join(' • ')}</div>
                    </div>
                    <button className="px-3 py-1 bg-blue-600 text-white text-xs font-medium hover:bg-blue-700">
                      Review
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {activeTab === 'analytics' && (
          <div className="space-y-3">
            <h2 className="text-sm font-semibold text-gray-900 mb-3">TBML Analytics & Trends</h2>

            {/* Trade Volume by Country */}
            <div className="border border-gray-200 p-3">
              <h3 className="text-sm font-semibold text-gray-900 mb-3">Top Trading Countries (This Quarter)</h3>
              <div className="space-y-2">
                {[
                  { country: 'South Africa', imports: '$12.4M', exports: '$8.2M', riskScore: 45 },
                  { country: 'China', imports: '$8.9M', exports: '$3.1M', riskScore: 72 },
                  { country: 'UAE', imports: '$6.7M', exports: '$14.3M', riskScore: 78 },
                  { country: 'India', imports: '$5.2M', exports: '$2.8M', riskScore: 58 },
                  { country: 'United Kingdom', imports: '$4.1M', exports: '$1.9M', riskScore: 35 }
                ].map((country, idx) => (
                  <div key={idx} className="border border-gray-200 p-2">
                    <div className="flex justify-between items-center mb-1">
                      <span className="text-xs font-medium text-gray-900">{country.country}</span>
                      <span className="text-xs text-gray-600">Risk: {country.riskScore}</span>
                    </div>
                    <div className="grid grid-cols-2 gap-2 text-xs text-gray-600">
                      <div>Imports: {country.imports}</div>
                      <div>Exports: {country.exports}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Monthly Trend */}
            <div className="grid grid-cols-2 gap-3">
              <div className="border border-gray-200 p-3">
                <h3 className="text-sm font-semibold text-gray-900 mb-2">Price Variance Trend</h3>
                <div className="space-y-2">
                  {[
                    { month: 'October', avgVariance: '+42%', color: 'red' },
                    { month: 'September', avgVariance: '+38%', color: 'orange' },
                    { month: 'August', avgVariance: '+29%', color: 'orange' },
                    { month: 'July', avgVariance: '+18%', color: 'yellow' }
                  ].map((item, idx) => (
                    <div key={idx}>
                      <div className="flex justify-between text-xs mb-1">
                        <span className="font-medium text-gray-900">{item.month}</span>
                        <span className={`text-${item.color}-600`}>{item.avgVariance}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="border border-gray-200 p-3">
                <h3 className="text-sm font-semibold text-gray-900 mb-2">Detection Rate</h3>
                <div className="space-y-2">
                  {[
                    { type: 'Over-invoicing', rate: 28, detected: 8 },
                    { type: 'Under-invoicing', rate: 41, detected: 12 },
                    { type: 'Phantom Shipping', rate: 10, detected: 3 },
                    { type: 'Multiple Invoicing', rate: 17, detected: 5 }
                  ].map((item, idx) => (
                    <div key={idx}>
                      <div className="flex justify-between text-xs mb-1">
                        <span className="font-medium text-gray-900">{item.type}</span>
                        <span className="text-gray-600">{item.detected} cases</span>
                      </div>
                      <div className="w-full bg-gray-200 h-2">
                        <div className="h-2 bg-red-500" style={{ width: `${item.rate}%` }}></div>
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
      {showModal && selectedTrade && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white max-w-4xl w-full max-h-[90vh] overflow-y-auto">
            <div className="sticky top-0 bg-white border-b border-gray-200 p-4 flex justify-between items-center">
              <h2 className="text-lg font-bold text-gray-900">Trade Transaction Details - {selectedTrade.id}</h2>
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
                  <span className={`inline-block px-2 py-1 text-xs font-medium ${getStatusBadge(selectedTrade.status)}`}>
                    {selectedTrade.status}
                  </span>
                </div>
                <div className="border border-gray-200 p-3">
                  <div className="text-xs text-gray-600 mb-1">Risk Level</div>
                  <span className={`inline-block px-2 py-1 text-xs font-medium ${getRiskBadge(selectedTrade.riskLevel)}`}>
                    {selectedTrade.riskLevel}
                  </span>
                </div>
                <div className="border border-gray-200 p-3">
                  <div className="text-xs text-gray-600 mb-1">Risk Score</div>
                  <div className="text-lg font-bold text-gray-900">{selectedTrade.riskScore}/100</div>
                </div>
              </div>

              {/* Trade Information */}
              <div className="border border-gray-200 p-3">
                <h3 className="text-sm font-semibold text-gray-900 mb-3">Trade Information</h3>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <div className="text-xs text-gray-600">Trade ID</div>
                    <div className="text-sm font-medium text-gray-900">{selectedTrade.id}</div>
                  </div>
                  <div>
                    <div className="text-xs text-gray-600">Date & Time</div>
                    <div className="text-sm font-medium text-gray-900">{selectedTrade.date} {selectedTrade.time}</div>
                  </div>
                  <div>
                    <div className="text-xs text-gray-600">Commodity</div>
                    <div className="text-sm font-medium text-gray-900">{selectedTrade.commodity}</div>
                  </div>
                  <div>
                    <div className="text-xs text-gray-600">HS Code</div>
                    <div className="text-sm font-medium text-gray-900">{selectedTrade.hsCode}</div>
                  </div>
                  <div>
                    <div className="text-xs text-gray-600">Quantity</div>
                    <div className="text-sm font-medium text-gray-900">{selectedTrade.quantity}</div>
                  </div>
                  <div>
                    <div className="text-xs text-gray-600">Weight</div>
                    <div className="text-sm font-medium text-gray-900">{selectedTrade.weight}</div>
                  </div>
                  <div>
                    <div className="text-xs text-gray-600">Port of Entry</div>
                    <div className="text-sm font-medium text-gray-900">{selectedTrade.portOfEntry}</div>
                  </div>
                  <div>
                    <div className="text-xs text-gray-600">Invoice Number</div>
                    <div className="text-sm font-medium text-gray-900">{selectedTrade.invoiceNumber}</div>
                  </div>
                  <div>
                    <div className="text-xs text-gray-600">Bill of Lading</div>
                    <div className="text-sm font-medium text-gray-900">{selectedTrade.billOfLading}</div>
                  </div>
                </div>
              </div>

              {/* Valuation Analysis */}
              <div className="border border-red-200 bg-red-50 p-3">
                <h3 className="text-sm font-semibold text-red-900 mb-3">Valuation Analysis</h3>
                <div className="grid grid-cols-3 gap-3">
                  <div>
                    <div className="text-xs text-red-700">Declared Value</div>
                    <div className="text-sm font-bold text-red-900">${selectedTrade.declaredValue.toLocaleString()}</div>
                  </div>
                  <div>
                    <div className="text-xs text-red-700">Market Value</div>
                    <div className="text-sm font-bold text-red-900">${selectedTrade.marketValue.toLocaleString()}</div>
                  </div>
                  <div>
                    <div className="text-xs text-red-700">Price Variance</div>
                    <div className="text-sm font-bold text-red-900">
                      {selectedTrade.variance > 0 ? '+' : ''}{selectedTrade.variance}%
                    </div>
                  </div>
                </div>
                <div className="mt-2 p-2 bg-red-100 border border-red-200">
                  <div className="text-xs font-semibold text-red-800">
                    ⚠ {selectedTrade.variance > 20 ? 'Over-Invoicing Detected' : selectedTrade.variance < -20 ? 'Under-Invoicing Detected' : 'Minor Variance'}
                  </div>
                </div>
              </div>

              {/* Importer Details */}
              <div className="border border-gray-200 p-3">
                <h3 className="text-sm font-semibold text-gray-900 mb-3">Importer Information</h3>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <div className="text-xs text-gray-600">Company Name</div>
                    <div className="text-sm font-medium text-gray-900">{selectedTrade.importer}</div>
                  </div>
                  <div>
                    <div className="text-xs text-gray-600">TIN Number</div>
                    <div className="text-sm font-medium text-gray-900">{selectedTrade.importerTIN}</div>
                  </div>
                  <div className="col-span-2">
                    <div className="text-xs text-gray-600">Address</div>
                    <div className="text-sm font-medium text-gray-900">{selectedTrade.importerAddress}</div>
                  </div>
                </div>
              </div>

              {/* Exporter Details */}
              <div className="border border-gray-200 p-3">
                <h3 className="text-sm font-semibold text-gray-900 mb-3">Exporter Information</h3>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <div className="text-xs text-gray-600">Company Name</div>
                    <div className="text-sm font-medium text-gray-900">{selectedTrade.exporter}</div>
                  </div>
                  <div>
                    <div className="text-xs text-gray-600">Country</div>
                    <div className="text-sm font-medium text-gray-900">{selectedTrade.exporterCountry}</div>
                  </div>
                  <div className="col-span-2">
                    <div className="text-xs text-gray-600">Address</div>
                    <div className="text-sm font-medium text-gray-900">{selectedTrade.exporterAddress}</div>
                  </div>
                </div>
              </div>

              {/* Risk Flags */}
              <div className="border border-gray-200 p-3">
                <h3 className="text-sm font-semibold text-gray-900 mb-3">Risk Flags</h3>
                <div className="flex flex-wrap gap-2">
                  {selectedTrade.flags.map((flag, idx) => (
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
                  <div className="text-sm font-medium text-gray-900">{selectedTrade.analyst}</div>
                </div>
                <div>
                  <div className="text-xs text-gray-600">Notes</div>
                  <div className="text-sm text-gray-900 mt-1">{selectedTrade.notes}</div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex gap-2 pt-3 border-t border-gray-200">
                <button className="px-4 py-2 bg-red-600 text-white text-xs font-medium hover:bg-red-700">
                  Block Import
                </button>
                <button className="px-4 py-2 bg-orange-600 text-white text-xs font-medium hover:bg-orange-700">
                  Escalate to ZIMRA
                </button>
                <button className="px-4 py-2 bg-green-600 text-white text-xs font-medium hover:bg-green-700">
                  Clear Transaction
                </button>
                <button className="px-4 py-2 bg-blue-600 text-white text-xs font-medium hover:bg-blue-700">
                  Request Inspection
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

export default TradeBasedML;

