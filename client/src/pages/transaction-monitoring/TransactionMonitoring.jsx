import React, { useState } from 'react';
import RulesEngine from './components/RulesEngine';
import ScenarioBuilder from './components/ScenarioBuilder';
import BehavioralProfiling from './components/BehavioralProfiling';
import RealTimeAlerts from './components/RealTimeAlerts';

const TransactionMonitoring = () => {
  const [activeTab, setActiveTab] = useState('dashboard');

  // Dashboard Component
  const DashboardOverview = () => (
    <div className="space-y-3">
      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-3">
        <div className="bg-white p-3 border border-gray-200">
          <div className="flex items-center justify-between">
            <div>
              <div className="text-xs text-gray-600">Transactions Today</div>
              <div className="text-2xl font-bold text-gray-900">8,247</div>
              <div className="text-xs text-green-600 mt-1">↑ 15% from yesterday</div>
            </div>
            <div className="h-12 w-12 bg-blue-100 rounded-full flex items-center justify-center">
              <svg className="h-6 w-6 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
              </svg>
            </div>
          </div>
        </div>

        <div className="bg-white p-3 border border-gray-200">
          <div className="flex items-center justify-between">
            <div>
              <div className="text-xs text-gray-600">Alerts Generated</div>
              <div className="text-2xl font-bold text-orange-600">142</div>
              <div className="text-xs text-orange-600 mt-1">28 high priority</div>
            </div>
            <div className="h-12 w-12 bg-orange-100 rounded-full flex items-center justify-center">
              <svg className="h-6 w-6 text-orange-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
              </svg>
            </div>
          </div>
        </div>

        <div className="bg-white p-3 border border-gray-200">
          <div className="flex items-center justify-between">
            <div>
              <div className="text-xs text-gray-600">Active Rules</div>
              <div className="text-2xl font-bold text-gray-900">38</div>
              <div className="text-xs text-gray-600 mt-1">6 scenarios running</div>
            </div>
            <div className="h-12 w-12 bg-green-100 rounded-full flex items-center justify-center">
              <svg className="h-6 w-6 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
          </div>
        </div>

        <div className="bg-white p-3 border border-gray-200">
          <div className="flex items-center justify-between">
            <div>
              <div className="text-xs text-gray-600">Total Volume</div>
              <div className="text-2xl font-bold text-gray-900">$12.4M</div>
              <div className="text-xs text-gray-600 mt-1">Across all channels</div>
            </div>
            <div className="h-12 w-12 bg-purple-100 rounded-full flex items-center justify-center">
              <svg className="h-6 w-6 text-purple-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
          </div>
        </div>
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        {/* Alert Trends */}
        <div className="bg-white border border-gray-200 p-3">
          <h3 className="text-sm font-semibold text-gray-900 mb-3">Alert Trends (Last 7 Days)</h3>
          <div className="relative h-32">
            <div className="flex items-end justify-between h-full gap-1 border-l border-b border-gray-300 pl-2 pb-2">
              {[45, 52, 38, 61, 47, 58, 68].map((value, idx) => (
                <div key={idx} className="flex-1 flex flex-col items-center justify-end group relative">
                  <div 
                    className="w-full bg-orange-500 hover:bg-orange-600 transition-all cursor-pointer"
                    style={{ height: `${value}%` }}
                  >
                    <div className="hidden group-hover:block absolute -top-6 left-1/2 transform -translate-x-1/2 bg-gray-800 text-white text-xs px-2 py-1 whitespace-nowrap">
                      {Math.round(value * 2)} alerts
                    </div>
                  </div>
                  <div className="text-xs text-gray-500 mt-1">
                    {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'][idx]}
                  </div>
                </div>
              ))}
            </div>
            {/* Y-axis labels */}
            <div className="absolute left-0 top-0 bottom-8 flex flex-col justify-between text-xs text-gray-500">
              <span>100</span>
              <span>75</span>
              <span>50</span>
              <span>25</span>
              <span>0</span>
            </div>
          </div>
        </div>

        {/* Channel Distribution */}
        <div className="bg-white border border-gray-200 p-3">
          <h3 className="text-sm font-semibold text-gray-900 mb-3">Transaction by Channel</h3>
          <div className="space-y-2">
            {[
              { channel: 'Mobile Money (Ecocash)', percentage: 42, count: 3468, color: 'bg-blue-500' },
              { channel: 'RTGS Transfers', percentage: 28, count: 2309, color: 'bg-green-500' },
              { channel: 'Cash Deposits', percentage: 18, count: 1484, color: 'bg-yellow-500' },
              { channel: 'International Wires', percentage: 8, count: 660, color: 'bg-purple-500' },
              { channel: 'Other', percentage: 4, count: 326, color: 'bg-gray-500' }
            ].map((item, idx) => (
              <div key={idx}>
                <div className="flex justify-between text-xs mb-1">
                  <span className="font-medium text-gray-900">{item.channel}</span>
                  <span className="text-gray-600">{item.count} ({item.percentage}%)</span>
                </div>
                <div className="w-full bg-gray-200 h-2">
                  <div className={`h-2 ${item.color}`} style={{ width: `${item.percentage}%` }}></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
        <div className="bg-white border border-gray-200 p-3">
          <h3 className="text-xs font-semibold text-gray-700 mb-2">Top Alert Types</h3>
          <div className="space-y-1">
            {[
              { type: 'High Value Transaction', count: 45 },
              { type: 'Structuring Pattern', count: 38 },
              { type: 'Rapid Movement', count: 29 },
              { type: 'Unusual Velocity', count: 22 }
            ].map((alert, idx) => (
              <div key={idx} className="flex justify-between text-xs">
                <span className="text-gray-700">{alert.type}</span>
                <span className="font-semibold text-gray-900">{alert.count}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white border border-gray-200 p-3">
          <h3 className="text-xs font-semibold text-gray-700 mb-2">High Risk Customers</h3>
          <div className="space-y-1">
            {[
              { name: 'Nhaka Enterprises', alerts: 12 },
              { name: 'Tendai Moyo', alerts: 8 },
              { name: 'Chipo Trading', alerts: 7 },
              { name: 'Rudo Chihota', alerts: 5 }
            ].map((customer, idx) => (
              <div key={idx} className="flex justify-between text-xs">
                <span className="text-gray-700">{customer.name}</span>
                <span className="font-semibold text-red-600">{customer.alerts} alerts</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white border border-gray-200 p-3">
          <h3 className="text-xs font-semibold text-gray-700 mb-2">System Performance</h3>
          <div className="space-y-2">
            <div>
              <div className="flex justify-between text-xs mb-1">
                <span className="text-gray-700">Processing Speed</span>
                <span className="text-green-600">98.5%</span>
              </div>
              <div className="w-full bg-gray-200 h-1.5">
                <div className="h-1.5 bg-green-500" style={{ width: '98.5%' }}></div>
              </div>
            </div>
            <div>
              <div className="flex justify-between text-xs mb-1">
                <span className="text-gray-700">Rule Coverage</span>
                <span className="text-blue-600">94.2%</span>
              </div>
              <div className="w-full bg-gray-200 h-1.5">
                <div className="h-1.5 bg-blue-500" style={{ width: '94.2%' }}></div>
              </div>
            </div>
            <div>
              <div className="flex justify-between text-xs mb-1">
                <span className="text-gray-700">False Positive Rate</span>
                <span className="text-yellow-600">12.8%</span>
              </div>
              <div className="w-full bg-gray-200 h-1.5">
                <div className="h-1.5 bg-yellow-500" style={{ width: '12.8%' }}></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  const tabs = [
    { id: 'dashboard', label: 'Overview', component: DashboardOverview },
    { id: 'rules', label: 'Rules Engine', component: RulesEngine },
    { id: 'scenarios', label: 'Scenario Builder', component: ScenarioBuilder },
    { id: 'profiling', label: 'Behavioral Profiling', component: BehavioralProfiling },
    { id: 'alerts', label: 'Real-Time Alerts', component: RealTimeAlerts },
  ];

  const ActiveComponent = tabs.find(tab => tab.id === activeTab)?.component;

  return (
    <div className="p-3 max-w-7xl mx-auto">
      <div className="mb-4">
        <h1 className="text-xl font-bold text-gray-800 mb-1">
          Transaction Monitoring
        </h1>
        <p className="text-xs text-gray-600">
          Detect suspicious activity based on behavioral and statistical patterns
        </p>
      </div>

      {/* Tabs */}
      <div className="bg-white shadow-md mb-3">
        <div className="border-b border-gray-200">
          <nav className="flex flex-wrap -mb-px">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`py-2 px-4 text-xs font-medium border-b-2 transition-colors ${
                  activeTab === tab.id
                    ? 'border-blue-600 text-blue-600'
                    : 'border-transparent text-gray-600 hover:text-gray-800 hover:border-gray-300'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </nav>
        </div>

        {/* Tab Content */}
        <div className="p-3">
          {ActiveComponent && <ActiveComponent />}
        </div>
      </div>
    </div>
  );
};

export default TransactionMonitoring;

