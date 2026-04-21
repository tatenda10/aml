import React, { useState } from 'react';

const ReportingAnalytics = () => {
  const [selectedReport, setSelectedReport] = useState('operational');

  const reportCategories = [
    { id: 'operational', label: 'Operational Reports', icon: '📊' },
    { id: 'risk', label: 'Risk Analytics', icon: '🎯' },
    { id: 'regulatory', label: 'Regulatory Dashboard', icon: '📋' },
    { id: 'trends', label: 'Trend Analysis', icon: '📈' },
  ];

  const operationalMetrics = [
    { label: 'Alerts Generated', value: 145, change: '+12%', trend: 'up' },
    { label: 'Alerts Resolved', value: 128, change: '+8%', trend: 'up' },
    { label: 'Cases Created', value: 23, change: '+15%', trend: 'up' },
    { label: 'Cases Closed', value: 18, change: '+5%', trend: 'up' },
    { label: 'STRs Filed to RBZ', value: 5, change: '+2', trend: 'up' },
    { label: 'Avg Resolution Time', value: '3.2 days', change: '-0.5 days', trend: 'down' },
  ];

  const complianceKPIs = [
    { metric: 'KYC Compliance Rate', value: 98, threshold: 95, status: 'compliant' },
    { metric: 'RBZ STR Filing Timeliness', value: 96, threshold: 90, status: 'compliant' },
    { metric: 'Alert Response Time', value: 89, threshold: 85, status: 'compliant' },
    { metric: 'Customer Risk Assessment', value: 92, threshold: 95, status: 'warning' },
  ];

  const topAnalysts = [
    { name: 'Ruvimbo Nyathi', alerts: 45, closed: 38, avgTime: '2.8 days' },
    { name: 'Tapiwa Mpofu', alerts: 42, closed: 35, avgTime: '3.1 days' },
    { name: 'Tendai Chikwanha', alerts: 38, closed: 32, avgTime: '3.4 days' },
    { name: 'Chipo Mutasa', alerts: 35, closed: 30, avgTime: '3.0 days' },
  ];

  return (
    <div className="p-3 max-w-7xl mx-auto">
      <div className="mb-4">
        <h1 className="text-xl font-bold text-gray-800 mb-1">
          Reporting & Analytics
        </h1>
        <p className="text-xs text-gray-600">
          Comprehensive insights for RBZ compliance and audit purposes
        </p>
      </div>

      {/* Report Category Selection */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-2 mb-3">
        {reportCategories.map((category) => (
          <button
            key={category.id}
            onClick={() => setSelectedReport(category.id)}
            className={`p-2 border-2 transition-all ${
              selectedReport === category.id
                ? 'border-blue-600 bg-blue-50'
                : 'border-gray-200 bg-white hover:border-gray-300'
            }`}
          >
            <div className="text-xl mb-1">{category.icon}</div>
            <div className={`text-xs font-medium ${
              selectedReport === category.id ? 'text-blue-600' : 'text-gray-700'
            }`}>
              {category.label}
            </div>
          </button>
        ))}
      </div>

      {/* Report Content */}
      <div className="bg-white shadow-md p-3">
        {selectedReport === 'operational' && (
          <div>
            <div className="flex justify-between items-center mb-2">
              <h2 className="text-sm font-semibold text-gray-800">Operational Reports</h2>
              <div className="flex space-x-1">
                <button className="px-2 py-1 text-xs bg-gray-200 text-gray-700 hover:bg-gray-300">
                  Last 7 Days
                </button>
                <button className="px-2 py-1 text-xs bg-blue-600 text-white hover:bg-blue-700">
                  Export Report
                </button>
              </div>
            </div>

            {/* Operational Metrics */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-2 mb-3">
              {operationalMetrics.map((metric, index) => (
                <div key={index} className="bg-gray-50 p-2 border border-gray-200">
                  <p className="text-xs text-gray-600 mb-0.5">{metric.label}</p>
                  <div className="flex items-end justify-between">
                    <p className="text-lg font-bold text-gray-900">{metric.value}</p>
                    <span className={`text-xs font-medium ${
                      metric.trend === 'up' ? 'text-green-600' : 'text-red-600'
                    }`}>
                      {metric.change}
                    </span>
                  </div>
                </div>
              ))}
            </div>

            {/* Activity Chart */}
            <div className="mb-3">
              <h3 className="text-xs font-medium text-gray-800 mb-2">Alert Activity Trend (Last 30 Days)</h3>
              <div className="bg-gray-50 p-2 border border-gray-200">
                <div className="h-40 flex items-end justify-between space-x-0.5">
                  {[18, 24, 19, 28, 32, 26, 30, 35, 29, 38, 42, 37, 45, 39, 41, 48, 44, 38, 42, 45, 41, 43, 47, 40, 38, 42, 45, 43, 46, 48].map((value, idx) => (
                    <div key={idx} className="flex-1 flex items-end justify-center group relative" style={{ height: '100%' }}>
                      <div 
                        className="w-full bg-blue-500 hover:bg-blue-600 transition-all"
                        style={{ height: `${(value / 50) * 100}%` }}
                      >
                      </div>
                      <span className="absolute -top-5 left-1/2 transform -translate-x-1/2 text-xs font-medium text-gray-700 opacity-0 group-hover:opacity-100 whitespace-nowrap">
                        {value}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Top Performers */}
            <div>
              <h3 className="text-xs font-medium text-gray-800 mb-2">Top Performing Analysts</h3>
              <div className="overflow-x-auto">
                <table className="min-w-full divide-y divide-gray-200">
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="px-3 py-2 text-left text-xs font-medium text-gray-500 uppercase">Analyst</th>
                      <th className="px-3 py-2 text-left text-xs font-medium text-gray-500 uppercase">Alerts Handled</th>
                      <th className="px-3 py-2 text-left text-xs font-medium text-gray-500 uppercase">Cases Closed</th>
                      <th className="px-3 py-2 text-left text-xs font-medium text-gray-500 uppercase">Avg Time</th>
                    </tr>
                  </thead>
                  <tbody className="bg-white divide-y divide-gray-200">
                    {topAnalysts.map((analyst, idx) => (
                      <tr key={idx}>
                        <td className="px-3 py-2 whitespace-nowrap text-xs font-medium text-gray-900">{analyst.name}</td>
                        <td className="px-3 py-2 whitespace-nowrap text-xs text-gray-600">{analyst.alerts}</td>
                        <td className="px-3 py-2 whitespace-nowrap text-xs text-gray-600">{analyst.closed}</td>
                        <td className="px-3 py-2 whitespace-nowrap text-xs text-gray-600">{analyst.avgTime}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {selectedReport === 'risk' && (
          <div>
            <div className="flex justify-between items-center mb-2">
              <h2 className="text-sm font-semibold text-gray-800">Risk Analytics</h2>
              <button className="px-2 py-1 text-xs bg-blue-600 text-white hover:bg-blue-700">
                Export Report
              </button>
            </div>

            {/* Risk Distribution */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mb-3">
              <div className="bg-gray-50 p-3 border border-gray-200">
                <h3 className="text-xs font-medium text-gray-800 mb-2">Customer Risk Distribution</h3>
                <div className="h-48 flex items-center justify-center mb-2">
                  {/* Donut Chart */}
                  <div className="relative w-32 h-32">
                    <svg viewBox="0 0 100 100" className="transform -rotate-90">
                      <circle cx="50" cy="50" r="40" fill="none" stroke="#dc2626" strokeWidth="20" strokeDasharray="125.6 251.2" strokeDashoffset="0" />
                      <circle cx="50" cy="50" r="40" fill="none" stroke="#ca8a04" strokeWidth="20" strokeDasharray="83.7 251.2" strokeDashoffset="-125.6" />
                      <circle cx="50" cy="50" r="40" fill="none" stroke="#16a34a" strokeWidth="20" strokeDasharray="42.7 251.2" strokeDashoffset="-209.3" />
                    </svg>
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="text-center">
                        <p className="text-sm font-bold text-gray-800">850</p>
                        <p className="text-xs text-gray-600">Total</p>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="space-y-1 text-xs">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center">
                      <div className="w-3 h-3 bg-red-600 mr-1"></div>
                      <span className="text-gray-700">High Risk</span>
                    </div>
                    <span className="font-medium text-gray-900">425 (50%)</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center">
                      <div className="w-3 h-3 bg-yellow-600 mr-1"></div>
                      <span className="text-gray-700">Medium Risk</span>
                    </div>
                    <span className="font-medium text-gray-900">280 (33%)</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center">
                      <div className="w-3 h-3 bg-green-600 mr-1"></div>
                      <span className="text-gray-700">Low Risk</span>
                    </div>
                    <span className="font-medium text-gray-900">145 (17%)</span>
                  </div>
                </div>
              </div>

              <div className="bg-gray-50 p-3 border border-gray-200">
                <h3 className="text-xs font-medium text-gray-800 mb-2">Risk by Product/Channel</h3>
                <div className="space-y-2">
                  <div className="flex justify-between items-center">
                    <span className="text-xs text-gray-700">Savings Accounts</span>
                    <div className="flex items-center space-x-2">
                      <div className="w-20 bg-gray-200 h-2">
                        <div className="bg-green-600 h-2" style={{width: '30%'}}></div>
                      </div>
                      <span className="text-xs font-medium text-gray-700 w-8">30</span>
                    </div>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-xs text-gray-700">RTGS Transfers</span>
                    <div className="flex items-center space-x-2">
                      <div className="w-20 bg-gray-200 h-2">
                        <div className="bg-yellow-600 h-2" style={{width: '65%'}}></div>
                      </div>
                      <span className="text-xs font-medium text-gray-700 w-8">65</span>
                    </div>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-xs text-gray-700">Cash Transactions</span>
                    <div className="flex items-center space-x-2">
                      <div className="w-20 bg-gray-200 h-2">
                        <div className="bg-red-600 h-2" style={{width: '85%'}}></div>
                      </div>
                      <span className="text-xs font-medium text-gray-700 w-8">85</span>
                    </div>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-xs text-gray-700">Mobile Money (Ecocash)</span>
                    <div className="flex items-center space-x-2">
                      <div className="w-20 bg-gray-200 h-2">
                        <div className="bg-yellow-600 h-2" style={{width: '55%'}}></div>
                      </div>
                      <span className="text-xs font-medium text-gray-700 w-8">55</span>
                    </div>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-xs text-gray-700">Cross-Border Payments</span>
                    <div className="flex items-center space-x-2">
                      <div className="w-20 bg-gray-200 h-2">
                        <div className="bg-red-600 h-2" style={{width: '78%'}}></div>
                      </div>
                      <span className="text-xs font-medium text-gray-700 w-8">78</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Heat Map */}
            <div>
              <h3 className="text-xs font-medium text-gray-800 mb-2">Risk Heatmap by Zimbabwe Region</h3>
              <div className="bg-gray-50 p-3 border border-gray-200">
                <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
                  {[
                    { region: 'Harare', risk: 75, count: 285 },
                    { region: 'Bulawayo', risk: 68, count: 142 },
                    { region: 'Mutare', risk: 52, count: 98 },
                    { region: 'Gweru', risk: 45, count: 76 },
                    { region: 'Kwekwe', risk: 58, count: 64 },
                    { region: 'Masvingo', risk: 42, count: 52 },
                    { region: 'Chitungwiza', risk: 70, count: 87 },
                    { region: 'Kadoma', risk: 48, count: 46 },
                  ].map((item, idx) => (
                    <div 
                      key={idx} 
                      className={`p-2 border border-gray-300 ${
                        item.risk > 70 ? 'bg-red-100' :
                        item.risk > 60 ? 'bg-orange-100' :
                        item.risk > 50 ? 'bg-yellow-100' :
                        'bg-green-100'
                      }`}
                    >
                      <p className="text-xs font-medium text-gray-800">{item.region}</p>
                      <p className="text-lg font-bold text-gray-900">{item.risk}</p>
                      <p className="text-xs text-gray-600">{item.count} customers</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {selectedReport === 'regulatory' && (
          <div>
            <h2 className="text-sm font-semibold text-gray-800 mb-2">RBZ Regulatory Compliance Dashboard</h2>

            {/* Compliance KPIs */}
            <div className="space-y-2 mb-3">
              {complianceKPIs.map((kpi, index) => (
                <div key={index} className="bg-gray-50 p-2 border border-gray-200">
                  <div className="flex justify-between items-center mb-1">
                    <span className="text-xs font-medium text-gray-800">{kpi.metric}</span>
                    <span className={`px-1.5 py-0.5 text-xs font-medium ${
                      kpi.status === 'compliant' 
                        ? 'bg-green-100 text-green-800'
                        : 'bg-yellow-100 text-yellow-800'
                    }`}>
                      {kpi.status === 'compliant' ? 'Compliant' : 'Warning'}
                    </span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <div className="flex-1">
                      <div className="w-full bg-gray-200 h-2">
                        <div
                          className={`h-2 ${
                            kpi.status === 'compliant' ? 'bg-green-600' : 'bg-yellow-600'
                          }`}
                          style={{width: `${kpi.value}%`}}
                        ></div>
                      </div>
                    </div>
                    <div className="text-xs">
                      <span className="font-bold text-gray-900">{kpi.value}%</span>
                      <span className="text-gray-500"> / {kpi.threshold}%</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Regulatory Summary */}
            <div className="bg-blue-50 p-3 border border-blue-200">
              <h3 className="text-xs font-medium text-gray-800 mb-2">RBZ Compliance Summary</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
                <div>
                  <p className="text-gray-600 mb-0.5">STRs Filed to RBZ FIU (Q4):</p>
                  <p className="text-lg font-bold text-blue-600">15</p>
                </div>
                <div>
                  <p className="text-gray-600 mb-0.5">Customers Under EDD:</p>
                  <p className="text-lg font-bold text-blue-600">32</p>
                </div>
                <div>
                  <p className="text-gray-600 mb-0.5">PEP Screenings Completed:</p>
                  <p className="text-lg font-bold text-blue-600">156</p>
                </div>
                <div>
                  <p className="text-gray-600 mb-0.5">Sanctions Matches:</p>
                  <p className="text-lg font-bold text-blue-600">8</p>
                </div>
                <div>
                  <p className="text-gray-600 mb-0.5">Compliance Training Rate:</p>
                  <p className="text-lg font-bold text-blue-600">94%</p>
                </div>
                <div>
                  <p className="text-gray-600 mb-0.5">Policy Violations:</p>
                  <p className="text-lg font-bold text-blue-600">2</p>
                </div>
              </div>
            </div>
          </div>
        )}

        {selectedReport === 'trends' && (
          <div>
            <div className="flex justify-between items-center mb-2">
              <h2 className="text-sm font-semibold text-gray-800">Trend Analysis</h2>
              <button className="px-2 py-1 text-xs bg-blue-600 text-white hover:bg-blue-700">
                Export Report
              </button>
            </div>

            {/* Transaction Trends */}
            <div className="space-y-3">
              <div className="bg-gray-50 p-3 border border-gray-200">
                <h3 className="text-xs font-medium text-gray-800 mb-2">Transaction Volume Trends (6 Months)</h3>
                <div className="flex items-end justify-between space-x-2 h-40 mb-2">
                  {[
                    { month: 'May', cash: 42, rtgs: 30, mobile: 35 },
                    { month: 'Jun', cash: 45, rtgs: 32, mobile: 37 },
                    { month: 'Jul', cash: 44, rtgs: 35, mobile: 40 },
                    { month: 'Aug', cash: 46, rtgs: 34, mobile: 39 },
                    { month: 'Sep', cash: 47, rtgs: 36, mobile: 41 },
                    { month: 'Oct', cash: 49, rtgs: 37, mobile: 42 },
                  ].map((data, idx) => (
                    <div key={idx} className="flex-1 flex flex-col items-center">
                      <div className="w-full h-32 flex flex-col-reverse justify-start gap-0.5 mb-1">
                        <div className="w-full bg-red-500 hover:bg-red-600 transition-all cursor-pointer" style={{ height: `${data.cash}px` }} title={`Cash: ${data.cash}`}></div>
                        <div className="w-full bg-blue-500 hover:bg-blue-600 transition-all cursor-pointer" style={{ height: `${data.rtgs}px` }} title={`RTGS: ${data.rtgs}`}></div>
                        <div className="w-full bg-green-500 hover:bg-green-600 transition-all cursor-pointer" style={{ height: `${data.mobile}px` }} title={`Mobile: ${data.mobile}`}></div>
                      </div>
                      <span className="text-xs text-gray-600">{data.month}</span>
                    </div>
                  ))}
                </div>
                <div className="flex justify-center space-x-3 text-xs">
                  <div className="flex items-center">
                    <div className="w-3 h-3 bg-red-500 mr-1"></div>
                    <span className="text-gray-700">Cash</span>
                  </div>
                  <div className="flex items-center">
                    <div className="w-3 h-3 bg-blue-500 mr-1"></div>
                    <span className="text-gray-700">RTGS</span>
                  </div>
                  <div className="flex items-center">
                    <div className="w-3 h-3 bg-green-500 mr-1"></div>
                    <span className="text-gray-700">Mobile Money</span>
                  </div>
                </div>
              </div>

              <div className="bg-gray-50 p-3 border border-gray-200">
                <h3 className="text-xs font-medium text-gray-800 mb-2">Alert Patterns by Type</h3>
                <div className="h-40 flex items-end justify-between space-x-1 mb-2">
                  {[
                    { type: 'Large Cash', value: 42 },
                    { type: 'Structuring', value: 35 },
                    { type: 'Round Amt', value: 28 },
                    { type: 'Cross Border', value: 38 },
                    { type: 'Unusual Time', value: 25 },
                    { type: 'Rapid Txns', value: 32 },
                  ].map((item, idx) => (
                    <div key={idx} className="flex-1 flex flex-col items-center">
                      <div className="w-full flex items-end justify-center group relative h-32 mb-1">
                        <div 
                          className="w-full bg-orange-500 hover:bg-orange-600 transition-all cursor-pointer"
                          style={{ height: `${(item.value / 45) * 100}%` }}
                        >
                        </div>
                        <span className="absolute -top-5 left-1/2 transform -translate-x-1/2 text-xs font-medium text-gray-700 opacity-0 group-hover:opacity-100 whitespace-nowrap bg-white px-1">
                          {item.value}
                        </span>
                      </div>
                      <span className="text-xs text-gray-600 text-center leading-tight">{item.type}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Emerging Risks */}
              <div className="bg-yellow-50 p-3 border border-yellow-200">
                <h3 className="text-xs font-medium text-gray-800 mb-2">Emerging Risk Indicators (Zimbabwe)</h3>
                <div className="space-y-2">
                  <div className="flex items-start p-2 bg-white">
                    <span className="text-yellow-600 mr-2 text-sm">⚠️</span>
                    <div className="flex-1">
                      <p className="font-medium text-gray-800 text-xs">Increase in round-amount cash deposits</p>
                      <p className="text-xs text-gray-600">45% increase in last 30 days - potential structuring</p>
                    </div>
                  </div>
                  <div className="flex items-start p-2 bg-white">
                    <span className="text-yellow-600 mr-2 text-sm">⚠️</span>
                    <div className="flex-1">
                      <p className="font-medium text-gray-800 text-xs">Surge in mobile money transfers to high-risk regions</p>
                      <p className="text-xs text-gray-600">Ecocash transfers to Mozambique border areas up 38%</p>
                    </div>
                  </div>
                  <div className="flex items-start p-2 bg-white">
                    <span className="text-yellow-600 mr-2 text-sm">⚠️</span>
                    <div className="flex-1">
                      <p className="font-medium text-gray-800 text-xs">PEP-related transaction spike in Harare</p>
                      <p className="text-xs text-gray-600">23 PEP-linked transactions flagged for review</p>
                    </div>
                  </div>
                  <div className="flex items-start p-2 bg-white">
                    <span className="text-yellow-600 mr-2 text-sm">⚠️</span>
                    <div className="flex-1">
                      <p className="font-medium text-gray-800 text-xs">Cross-border RTGS patterns</p>
                      <p className="text-xs text-gray-600">Unusual South Africa transfer patterns detected</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default ReportingAnalytics;

