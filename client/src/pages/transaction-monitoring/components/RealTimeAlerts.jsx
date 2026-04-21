import React, { useState } from 'react';

const RealTimeAlerts = () => {
  const [filterStatus, setFilterStatus] = useState('all');
  const [filterPriority, setFilterPriority] = useState('all');

  const alerts = [
    {
      id: 'ALT001',
      timestamp: '2024-10-27 14:32:15',
      customer: 'Tendai Moyo (CUST001)',
      type: 'Large Cash Deposit',
      amount: 15000,
      rule: 'Large Cash Deposit Rule',
      priority: 'high',
      status: 'new',
      description: 'Cash deposit of USD 15,000 exceeds threshold - CBZ Bank',
    },
    {
      id: 'ALT002',
      timestamp: '2024-10-27 13:15:42',
      customer: 'Nhaka Enterprises (CUST003)',
      type: 'Rapid Withdrawal',
      amount: 8000,
      rule: 'Rapid Withdrawal Pattern',
      priority: 'medium',
      status: 'investigating',
      description: '5 withdrawals within 1 hour - Steward Bank',
    },
    {
      id: 'ALT003',
      timestamp: '2024-10-27 11:20:10',
      customer: 'Rudo Chihota (CUST002)',
      type: 'Round Amount Transaction',
      amount: 5000,
      rule: 'Round Amount Transactions',
      priority: 'low',
      status: 'resolved',
      description: 'Transaction in round amount - CABS',
    },
  ];

  const filteredAlerts = alerts.filter(alert => {
    if (filterStatus !== 'all' && alert.status !== filterStatus) return false;
    if (filterPriority !== 'all' && alert.priority !== filterPriority) return false;
    return true;
  });

  const getPriorityBadge = (priority) => {
    const styles = {
      high: 'bg-red-100 text-red-800',
      medium: 'bg-yellow-100 text-yellow-800',
      low: 'bg-green-100 text-green-800',
    };
    return (
      <span className={`px-2 py-1 rounded text-xs font-medium ${styles[priority]}`}>
        {priority.toUpperCase()}
      </span>
    );
  };

  const getStatusBadge = (status) => {
    const styles = {
      new: 'bg-blue-100 text-blue-800',
      investigating: 'bg-yellow-100 text-yellow-800',
      resolved: 'bg-green-100 text-green-800',
      dismissed: 'bg-gray-100 text-gray-800',
    };
    const labels = {
      new: 'New',
      investigating: 'Investigating',
      resolved: 'Resolved',
      dismissed: 'Dismissed',
    };
    return (
      <span className={`px-2 py-1 rounded text-xs font-medium ${styles[status]}`}>
        {labels[status]}
      </span>
    );
  };

  return (
    <div>
      <h2 className="text-lg font-semibold text-gray-800 mb-3">Real-Time Alerts</h2>
      
      {/* Alert Summary */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-2 mb-3">
        <div className="bg-blue-50 p-2 border border-blue-200">
          <p className="text-xs text-gray-600 mb-0.5">New Alerts</p>
          <p className="text-lg font-bold text-blue-600">
            {alerts.filter(a => a.status === 'new').length}
          </p>
        </div>

        <div className="bg-yellow-50 p-2 border border-yellow-200">
          <p className="text-xs text-gray-600 mb-0.5">Investigating</p>
          <p className="text-lg font-bold text-yellow-600">
            {alerts.filter(a => a.status === 'investigating').length}
          </p>
        </div>

        <div className="bg-red-50 p-2 border border-red-200">
          <p className="text-xs text-gray-600 mb-0.5">High Priority</p>
          <p className="text-lg font-bold text-red-600">
            {alerts.filter(a => a.priority === 'high').length}
          </p>
        </div>

        <div className="bg-green-50 p-2 border border-green-200">
          <p className="text-xs text-gray-600 mb-0.5">Resolved Today</p>
          <p className="text-lg font-bold text-green-600">
            {alerts.filter(a => a.status === 'resolved').length}
          </p>
        </div>
      </div>

      {/* Filters */}
      <div className="bg-white shadow-md p-2 mb-3">
        <div className="flex flex-wrap items-center gap-2">
          <div>
            <label className="text-xs font-medium text-gray-700 mr-1">Status:</label>
            <select
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value)}
              className="px-2 py-1.5 text-xs border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              <option value="all">All Status</option>
              <option value="new">New</option>
              <option value="investigating">Investigating</option>
              <option value="resolved">Resolved</option>
              <option value="dismissed">Dismissed</option>
            </select>
          </div>

          <div>
            <label className="text-xs font-medium text-gray-700 mr-1">Priority:</label>
            <select
              value={filterPriority}
              onChange={(e) => setFilterPriority(e.target.value)}
              className="px-2 py-1.5 text-xs border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              <option value="all">All Priorities</option>
              <option value="high">High</option>
              <option value="medium">Medium</option>
              <option value="low">Low</option>
            </select>
          </div>

          <div className="ml-auto">
            <button className="px-3 py-1.5 text-xs bg-blue-600 text-white hover:bg-blue-700 transition-colors">
              Refresh Alerts
            </button>
          </div>
        </div>
      </div>

      {/* Alerts List */}
      <div className="space-y-2">
        {filteredAlerts.map((alert) => (
          <div key={alert.id} className="bg-white border-2 border-gray-200 p-3 hover:border-blue-300 transition-colors">
            <div className="flex justify-between items-start mb-2">
              <div className="flex-1">
                <div className="flex items-center space-x-2 mb-1">
                  <h3 className="text-sm font-medium text-gray-800">{alert.type}</h3>
                  {getPriorityBadge(alert.priority)}
                  {getStatusBadge(alert.status)}
                </div>
                <p className="text-xs text-gray-600 mb-0.5">{alert.description}</p>
                <p className="text-xs text-gray-500">
                  Alert ID: {alert.id} | {alert.timestamp}
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-2 mb-2 text-xs">
              <div>
                <span className="text-gray-600">Customer:</span>
                <span className="ml-1 font-medium text-gray-900">{alert.customer}</span>
              </div>
              <div>
                <span className="text-gray-600">Amount:</span>
                <span className="ml-1 font-medium text-gray-900">USD {alert.amount.toLocaleString()}</span>
              </div>
              <div>
                <span className="text-gray-600">Rule Triggered:</span>
                <span className="ml-1 font-medium text-gray-900">{alert.rule}</span>
              </div>
            </div>

            <div className="flex space-x-1">
              {alert.status === 'new' && (
                <>
                  <button className="px-2 py-1 bg-blue-600 text-white text-xs hover:bg-blue-700">
                    Investigate
                  </button>
                  <button className="px-2 py-1 bg-gray-200 text-gray-800 text-xs hover:bg-gray-300">
                    Dismiss
                  </button>
                </>
              )}
              {alert.status === 'investigating' && (
                <>
                  <button className="px-2 py-1 bg-green-600 text-white text-xs hover:bg-green-700">
                    Resolve
                  </button>
                  <button className="px-2 py-1 bg-red-600 text-white text-xs hover:bg-red-700">
                    Create Case
                  </button>
                </>
              )}
              <button className="px-2 py-1 bg-gray-100 text-gray-800 text-xs hover:bg-gray-200">
                View Details
              </button>
              <button className="px-2 py-1 bg-gray-100 text-gray-800 text-xs hover:bg-gray-200">
                View Customer Profile
              </button>
            </div>
          </div>
        ))}
      </div>

      {filteredAlerts.length === 0 && (
        <div className="bg-white shadow-md p-8 text-center text-gray-500 text-xs">
          No alerts match the current filters
        </div>
      )}
    </div>
  );
};

export default RealTimeAlerts;

