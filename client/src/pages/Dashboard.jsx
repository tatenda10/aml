import React from 'react';
import { Link } from 'react-router-dom';

const Dashboard = () => {
  const recentAlerts = [
    { id: 'ALT001', time: '14:32', customer: 'Tendai Moyo', type: 'Large Cash Deposit', amount: 15000, priority: 'high', bank: 'CBZ Bank' },
    { id: 'ALT002', time: '13:15', customer: 'Nhaka Enterprises', type: 'Rapid Withdrawals', amount: 8000, priority: 'medium', bank: 'Steward Bank' },
    { id: 'ALT003', time: '11:20', customer: 'Rudo Chihota', type: 'Round Amount', amount: 10000, priority: 'medium', bank: 'CABS' },
    { id: 'ALT004', time: '09:45', customer: 'Farai Nyamande', type: 'Cross-Border', amount: 25000, priority: 'high', bank: 'Stanbic Bank' },
  ];

  const recentActivities = [
    { time: '14:30', user: 'Ruvimbo Nyathi', action: 'Updated case CASE001', type: 'case' },
    { time: '12:15', user: 'Tapiwa Mpofu', action: 'Added note to CASE002', type: 'note' },
    { time: '11:20', user: 'System', action: 'Generated alert ALT003', type: 'alert' },
    { time: '10:05', user: 'Tendai Chikwanha', action: 'Filed STR STR003', type: 'str' },
    { time: '09:30', user: 'Chipo Mutasa', action: 'Completed KYC review', type: 'kyc' },
  ];

  const getPriorityBadge = (priority) => {
    const styles = {
      high: 'bg-red-100 text-red-800',
      medium: 'bg-yellow-100 text-yellow-800',
      low: 'bg-green-100 text-green-800',
    };
    return <span className={`px-1.5 py-0.5 text-xs font-medium ${styles[priority]}`}>{priority.toUpperCase()}</span>;
  };

  return (
    <div className="p-3 max-w-7xl mx-auto">
      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-2 mb-3">
        <div className="bg-white border border-gray-200 p-3">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs text-gray-600 mb-0.5">Open Alerts</p>
              <p className="text-2xl font-bold text-orange-600">17</p>
              <p className="text-xs text-green-600">+3 today</p>
            </div>
            <div className="w-10 h-10 bg-orange-100 flex items-center justify-center">
              <svg className="w-5 h-5 text-orange-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
              </svg>
            </div>
          </div>
        </div>

        <div className="bg-white border border-gray-200 p-3">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs text-gray-600 mb-0.5">Active Cases</p>
              <p className="text-2xl font-bold text-blue-600">8</p>
              <p className="text-xs text-gray-600">2 investigating</p>
            </div>
            <div className="w-10 h-10 bg-blue-100 flex items-center justify-center">
              <svg className="w-5 h-5 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
            </div>
          </div>
        </div>

        <div className="bg-white border border-gray-200 p-3">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs text-gray-600 mb-0.5">High Risk Customers</p>
              <p className="text-2xl font-bold text-red-600">45</p>
              <p className="text-xs text-red-600">12 PEPs</p>
            </div>
            <div className="w-10 h-10 bg-red-100 flex items-center justify-center">
              <svg className="w-5 h-5 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
              </svg>
            </div>
          </div>
        </div>

        <div className="bg-white border border-gray-200 p-3">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs text-gray-600 mb-0.5">STRs Filed (Q4)</p>
              <p className="text-2xl font-bold text-green-600">15</p>
              <p className="text-xs text-gray-600">To RBZ FIU</p>
            </div>
            <div className="w-10 h-10 bg-green-100 flex items-center justify-center">
              <svg className="w-5 h-5 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
          </div>
        </div>
      </div>

      {/* Alert Trend */}
      <div className="bg-white border border-gray-200 p-3 mb-3">
        <h2 className="text-sm font-semibold text-gray-800 mb-2">Alert Activity (Last 7 Days)</h2>
        <div className="flex">
          {/* Y-axis */}
          <div className="flex flex-col justify-between h-48 pr-2 text-xs text-gray-600">
            <span>20</span>
            <span>15</span>
            <span>10</span>
            <span>5</span>
            <span>0</span>
          </div>
          
          {/* Chart */}
          <div className="flex-1">
            <div className="h-48 flex items-end justify-between space-x-1 border-l border-b border-gray-300 pl-2 pb-2">
              {[12, 15, 14, 18, 16, 20, 17].map((value, idx) => (
                <div key={idx} className="flex-1 flex items-end justify-center group relative" style={{ height: '100%' }}>
                  <div 
                    className="w-full bg-blue-500 hover:bg-blue-600 transition-all"
                    style={{ height: `${(value / 20) * 100}%` }}
                  ></div>
                  <span className="absolute -top-5 left-1/2 transform -translate-x-1/2 text-xs font-medium text-gray-700 opacity-0 group-hover:opacity-100 whitespace-nowrap bg-white px-1 border border-gray-200">
                    {value}
                  </span>
                </div>
              ))}
            </div>
            <div className="flex justify-between text-xs text-gray-600 mt-1 pl-2">
              <span>Mon</span>
              <span>Tue</span>
              <span>Wed</span>
              <span>Thu</span>
              <span>Fri</span>
              <span>Sat</span>
              <span>Sun</span>
            </div>
          </div>
        </div>
      </div>

      {/* Pie Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-3 mb-3">
        {/* Risk Distribution Pie Chart */}
        <div className="bg-white border border-gray-200 p-3">
          <h2 className="text-sm font-semibold text-gray-800 mb-2">Customer Risk Distribution</h2>
          <div className="flex items-center justify-center mb-3">
            <div className="relative w-40 h-40">
              <svg viewBox="0 0 100 100" className="transform -rotate-90">
                {/* High Risk - Red (50%) */}
                <circle cx="50" cy="50" r="40" fill="none" stroke="#dc2626" strokeWidth="20" strokeDasharray="125.6 251.2" strokeDashoffset="0" />
                {/* Medium Risk - Yellow (33%) */}
                <circle cx="50" cy="50" r="40" fill="none" stroke="#ca8a04" strokeWidth="20" strokeDasharray="83.7 251.2" strokeDashoffset="-125.6" />
                {/* Low Risk - Green (17%) */}
                <circle cx="50" cy="50" r="40" fill="none" stroke="#16a34a" strokeWidth="20" strokeDasharray="42.7 251.2" strokeDashoffset="-209.3" />
              </svg>
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-center">
                  <p className="text-lg font-bold text-gray-800">850</p>
                  <p className="text-xs text-gray-600">Customers</p>
                </div>
              </div>
            </div>
          </div>
          <div className="space-y-1 text-xs">
            <div className="flex items-center justify-between">
              <div className="flex items-center">
                <div className="w-3 h-3 bg-red-600 mr-2"></div>
                <span className="text-gray-700">High Risk</span>
              </div>
              <span className="font-medium text-gray-900">425 (50%)</span>
            </div>
            <div className="flex items-center justify-between">
              <div className="flex items-center">
                <div className="w-3 h-3 bg-yellow-600 mr-2"></div>
                <span className="text-gray-700">Medium Risk</span>
              </div>
              <span className="font-medium text-gray-900">280 (33%)</span>
            </div>
            <div className="flex items-center justify-between">
              <div className="flex items-center">
                <div className="w-3 h-3 bg-green-600 mr-2"></div>
                <span className="text-gray-700">Low Risk</span>
              </div>
              <span className="font-medium text-gray-900">145 (17%)</span>
            </div>
          </div>
        </div>

        {/* Case Status Pie Chart */}
        <div className="bg-white border border-gray-200 p-3">
          <h2 className="text-sm font-semibold text-gray-800 mb-2">Case Status Distribution</h2>
          <div className="flex items-center justify-center mb-3">
            <div className="relative w-40 h-40">
              <svg viewBox="0 0 100 100" className="transform -rotate-90">
                {/* Open - Blue (40%) */}
                <circle cx="50" cy="50" r="40" fill="none" stroke="#2563eb" strokeWidth="20" strokeDasharray="100.5 251.2" strokeDashoffset="0" />
                {/* Investigating - Orange (35%) */}
                <circle cx="50" cy="50" r="40" fill="none" stroke="#ea580c" strokeWidth="20" strokeDasharray="87.9 251.2" strokeDashoffset="-100.5" />
                {/* Closed - Green (25%) */}
                <circle cx="50" cy="50" r="40" fill="none" stroke="#16a34a" strokeWidth="20" strokeDasharray="62.8 251.2" strokeDashoffset="-188.4" />
              </svg>
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-center">
                  <p className="text-lg font-bold text-gray-800">23</p>
                  <p className="text-xs text-gray-600">Total Cases</p>
                </div>
              </div>
            </div>
          </div>
          <div className="space-y-1 text-xs">
            <div className="flex items-center justify-between">
              <div className="flex items-center">
                <div className="w-3 h-3 bg-blue-600 mr-2"></div>
                <span className="text-gray-700">Open</span>
              </div>
              <span className="font-medium text-gray-900">9 (40%)</span>
            </div>
            <div className="flex items-center justify-between">
              <div className="flex items-center">
                <div className="w-3 h-3 bg-orange-600 mr-2"></div>
                <span className="text-gray-700">Investigating</span>
              </div>
              <span className="font-medium text-gray-900">8 (35%)</span>
            </div>
            <div className="flex items-center justify-between">
              <div className="flex items-center">
                <div className="w-3 h-3 bg-green-600 mr-2"></div>
                <span className="text-gray-700">Closed</span>
              </div>
              <span className="font-medium text-gray-900">6 (25%)</span>
            </div>
          </div>
        </div>

        {/* Transaction Channels Pie Chart */}
        <div className="bg-white border border-gray-200 p-3">
          <h2 className="text-sm font-semibold text-gray-800 mb-2">Transaction Channels</h2>
          <div className="flex items-center justify-center mb-3">
            <div className="relative w-40 h-40">
              <svg viewBox="0 0 100 100" className="transform -rotate-90">
                {/* Cash - Red (35%) */}
                <circle cx="50" cy="50" r="40" fill="none" stroke="#dc2626" strokeWidth="20" strokeDasharray="87.9 251.2" strokeDashoffset="0" />
                {/* RTGS - Blue (30%) */}
                <circle cx="50" cy="50" r="40" fill="none" stroke="#2563eb" strokeWidth="20" strokeDasharray="75.4 251.2" strokeDashoffset="-87.9" />
                {/* Mobile Money - Green (25%) */}
                <circle cx="50" cy="50" r="40" fill="none" stroke="#16a34a" strokeWidth="20" strokeDasharray="62.8 251.2" strokeDashoffset="-163.3" />
                {/* Cross-Border - Purple (10%) */}
                <circle cx="50" cy="50" r="40" fill="none" stroke="#9333ea" strokeWidth="20" strokeDasharray="25.1 251.2" strokeDashoffset="-226.1" />
              </svg>
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-center">
                  <p className="text-lg font-bold text-gray-800">1.2K</p>
                  <p className="text-xs text-gray-600">Transactions</p>
                </div>
              </div>
            </div>
          </div>
          <div className="space-y-1 text-xs">
            <div className="flex items-center justify-between">
              <div className="flex items-center">
                <div className="w-3 h-3 bg-red-600 mr-2"></div>
                <span className="text-gray-700">Cash</span>
              </div>
              <span className="font-medium text-gray-900">420 (35%)</span>
            </div>
            <div className="flex items-center justify-between">
              <div className="flex items-center">
                <div className="w-3 h-3 bg-blue-600 mr-2"></div>
                <span className="text-gray-700">RTGS</span>
              </div>
              <span className="font-medium text-gray-900">360 (30%)</span>
            </div>
            <div className="flex items-center justify-between">
              <div className="flex items-center">
                <div className="w-3 h-3 bg-green-600 mr-2"></div>
                <span className="text-gray-700">Mobile Money</span>
              </div>
              <span className="font-medium text-gray-900">300 (25%)</span>
            </div>
            <div className="flex items-center justify-between">
              <div className="flex items-center">
                <div className="w-3 h-3 bg-purple-600 mr-2"></div>
                <span className="text-gray-700">Cross-Border</span>
              </div>
              <span className="font-medium text-gray-900">120 (10%)</span>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-3 mb-3">
        {/* Recent Alerts */}
        <div className="lg:col-span-2 bg-white border border-gray-200 p-3">
          <div className="flex justify-between items-center mb-2">
            <h2 className="text-sm font-semibold text-gray-800">Recent Alerts (Today)</h2>
            <Link to="/alerts-cases" className="text-xs text-blue-600 hover:text-blue-800">View All →</Link>
          </div>
          <div className="space-y-2">
            {recentAlerts.map((alert) => (
              <div key={alert.id} className="bg-gray-50 p-2 border border-gray-200 hover:border-blue-300 transition-colors">
                <div className="flex justify-between items-start mb-1">
                  <div className="flex-1">
                    <div className="flex items-center space-x-2 mb-0.5">
                      <span className="text-xs font-medium text-gray-800">{alert.type}</span>
                      {getPriorityBadge(alert.priority)}
                    </div>
                    <p className="text-xs text-gray-600">{alert.customer} • {alert.bank}</p>
                  </div>
                  <span className="text-xs text-gray-500">{alert.time}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-xs text-gray-600">USD {alert.amount.toLocaleString()}</span>
                  <span className="text-xs text-gray-500">{alert.id}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Quick Actions */}
        <div className="bg-white border border-gray-200 p-3">
          <h2 className="text-sm font-semibold text-gray-800 mb-2">Quick Actions</h2>
          <div className="space-y-1">
            <Link to="/alerts-cases" className="block w-full px-3 py-2 text-xs bg-blue-600 text-white hover:bg-blue-700 transition-colors text-center">
              View Alert Queue
            </Link>
            <Link to="/str-reporting" className="block w-full px-3 py-2 text-xs bg-green-600 text-white hover:bg-green-700 transition-colors text-center">
              File STR Report
            </Link>
            <Link to="/cdd-kyc" className="block w-full px-3 py-2 text-xs bg-purple-600 text-white hover:bg-purple-700 transition-colors text-center">
              Customer Onboarding
            </Link>
            <Link to="/risk-assessment" className="block w-full px-3 py-2 text-xs bg-orange-600 text-white hover:bg-orange-700 transition-colors text-center">
              Risk Assessment
            </Link>
          </div>

          <div className="mt-3 pt-3 border-t border-gray-200">
            <h3 className="text-xs font-medium text-gray-800 mb-2">System Status</h3>
            <div className="space-y-1.5 text-xs">
              <div className="flex items-center justify-between">
                <span className="text-gray-600">Transaction Monitoring</span>
                <span className="px-1.5 py-0.5 bg-green-100 text-green-800 font-medium">Active</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-gray-600">Watchlist Screening</span>
                <span className="px-1.5 py-0.5 bg-green-100 text-green-800 font-medium">Active</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-gray-600">Risk Scoring Engine</span>
                <span className="px-1.5 py-0.5 bg-green-100 text-green-800 font-medium">Active</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-gray-600">RBZ FIU Connection</span>
                <span className="px-1.5 py-0.5 bg-green-100 text-green-800 font-medium">Connected</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-3">
        {/* Risk Overview */}
        <div className="bg-white border border-gray-200 p-3">
          <h2 className="text-sm font-semibold text-gray-800 mb-2">Risk Overview by Region</h2>
          <div className="space-y-2">
            {[
              { region: 'Harare', risk: 75, customers: 285, level: 'high' },
              { region: 'Bulawayo', risk: 68, customers: 142, level: 'medium' },
              { region: 'Mutare', risk: 52, customers: 98, level: 'medium' },
              { region: 'Gweru', risk: 45, customers: 76, level: 'low' },
            ].map((item, idx) => (
              <div key={idx} className="flex justify-between items-center">
                <div className="flex-1">
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-xs font-medium text-gray-700">{item.region}</span>
                    <span className="text-xs text-gray-600">{item.customers} customers</span>
                  </div>
                  <div className="w-full bg-gray-200 h-2">
                    <div 
                      className={`h-2 ${
                        item.level === 'high' ? 'bg-red-600' :
                        item.level === 'medium' ? 'bg-yellow-600' :
                        'bg-green-600'
                      }`}
                      style={{ width: `${item.risk}%` }}
                    ></div>
                  </div>
                </div>
                <span className="text-xs font-bold text-gray-900 ml-2 w-8 text-right">{item.risk}</span>
              </div>
            ))}
          </div>
          <Link to="/risk-assessment" className="block text-xs text-blue-600 hover:text-blue-800 mt-2 text-center">
            View Full Risk Dashboard →
          </Link>
        </div>

        {/* Recent Activity */}
        <div className="bg-white border border-gray-200 p-3">
          <h2 className="text-sm font-semibold text-gray-800 mb-2">Recent Activity</h2>
          <div className="space-y-2">
            {recentActivities.map((activity, idx) => (
              <div key={idx} className="flex items-start">
                <div className={`w-1.5 h-1.5 rounded-full mt-1.5 mr-2 ${
                  activity.type === 'alert' ? 'bg-orange-600' :
                  activity.type === 'case' ? 'bg-blue-600' :
                  activity.type === 'str' ? 'bg-green-600' :
                  activity.type === 'kyc' ? 'bg-purple-600' :
                  'bg-gray-600'
                }`}></div>
                <div className="flex-1">
                  <p className="text-xs text-gray-800">
                    <span className="font-medium">{activity.user}</span> {activity.action}
                  </p>
                  <p className="text-xs text-gray-500">{activity.time}</p>
                </div>
              </div>
            ))}
          </div>
          <button className="w-full mt-2 px-3 py-1.5 text-xs bg-gray-200 text-gray-700 hover:bg-gray-300 transition-colors">
            View Full Audit Trail
          </button>
        </div>
      </div>

      {/* Compliance Summary */}
      <div className="bg-blue-50 border border-gray-200 p-3 mt-3 border border-blue-200">
        <h2 className="text-sm font-semibold text-gray-800 mb-2">RBZ Compliance Summary</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 text-xs">
          <div>
            <p className="text-gray-600 mb-0.5">KYC Compliance Rate</p>
            <p className="text-xl font-bold text-blue-600">98%</p>
          </div>
          <div>
            <p className="text-gray-600 mb-0.5">STR Filing Timeliness</p>
            <p className="text-xl font-bold text-blue-600">96%</p>
          </div>
          <div>
            <p className="text-gray-600 mb-0.5">Watchlist Matches</p>
            <p className="text-xl font-bold text-blue-600">45</p>
          </div>
          <div>
            <p className="text-gray-600 mb-0.5">Avg Case Resolution</p>
            <p className="text-xl font-bold text-blue-600">3.2 days</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;

