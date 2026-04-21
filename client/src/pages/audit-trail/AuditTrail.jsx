import { useState } from 'react';

const AuditTrail = () => {
  const [activeTab, setActiveTab] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedAction, setSelectedAction] = useState('all');

  // Sample audit trail data with Zimbabwean context
  const [auditLogs] = useState([
    {
      id: 'AUD-2024-001',
      timestamp: '2024-10-28 14:35:22',
      user: 'Ruvimbo Nyathi',
      role: 'Senior AML Analyst',
      action: 'Case Escalation',
      module: 'Alerts & Cases',
      entity: 'Case-2024-089',
      description: 'Escalated case for Nhaka Enterprises to management review',
      ipAddress: '196.42.108.45',
      severity: 'High',
      status: 'Success'
    },
    {
      id: 'AUD-2024-002',
      timestamp: '2024-10-28 14:12:10',
      user: 'Tapiwa Mpofu',
      role: 'AML Compliance Officer',
      action: 'STR Submission',
      module: 'STR Reporting',
      entity: 'STR-2024-015',
      description: 'Submitted STR to RBZ FIU for Tendai Moyo - suspicious cash deposits',
      ipAddress: '196.42.108.52',
      severity: 'Critical',
      status: 'Success'
    },
    {
      id: 'AUD-2024-003',
      timestamp: '2024-10-28 13:45:33',
      user: 'Chipo Mutasa',
      role: 'Risk Analyst',
      action: 'Risk Score Update',
      module: 'Risk Assessment',
      entity: 'Customer-ID-5678',
      description: 'Updated customer risk score from Medium to High based on transaction patterns',
      ipAddress: '196.42.108.67',
      severity: 'Medium',
      status: 'Success'
    },
    {
      id: 'AUD-2024-004',
      timestamp: '2024-10-28 13:22:15',
      user: 'Farai Chikwanha',
      role: 'Compliance Manager',
      action: 'Customer Due Diligence',
      module: 'CDD/KYC',
      entity: 'Customer-ID-9012',
      description: 'Completed enhanced due diligence for Rudo Chihota - PEP verification',
      ipAddress: '196.42.108.89',
      severity: 'High',
      status: 'Success'
    },
    {
      id: 'AUD-2024-005',
      timestamp: '2024-10-28 12:58:40',
      user: 'Tendai Chikwanha',
      role: 'Transaction Monitor',
      action: 'Alert Generation',
      module: 'Transaction Monitoring',
      entity: 'Alert-2024-234',
      description: 'Generated high-value alert for CBZ Bank transfer - $125,000 wire to China',
      ipAddress: '196.42.108.91',
      severity: 'High',
      status: 'Success'
    },
    {
      id: 'AUD-2024-006',
      timestamp: '2024-10-28 12:30:18',
      user: 'Admin User',
      role: 'System Administrator',
      action: 'User Access Modification',
      module: 'Users & Roles',
      entity: 'User-ID-234',
      description: 'Granted STR filing permissions to Tapiwa Mpofu',
      ipAddress: '196.42.108.12',
      severity: 'Critical',
      status: 'Success'
    },
    {
      id: 'AUD-2024-007',
      timestamp: '2024-10-28 11:45:52',
      user: 'Ruvimbo Nyathi',
      role: 'Senior AML Analyst',
      action: 'Sanctions Screening',
      module: 'CDD/KYC',
      entity: 'Customer-ID-3456',
      description: 'Performed sanctions screening - No matches found',
      ipAddress: '196.42.108.45',
      severity: 'Low',
      status: 'Success'
    },
    {
      id: 'AUD-2024-008',
      timestamp: '2024-10-28 11:15:29',
      user: 'Chipo Mutasa',
      role: 'Risk Analyst',
      action: 'Report Export',
      module: 'Reporting & Analytics',
      entity: 'Report-Monthly-Oct2024',
      description: 'Exported monthly AML activity report',
      ipAddress: '196.42.108.67',
      severity: 'Low',
      status: 'Success'
    },
    {
      id: 'AUD-2024-009',
      timestamp: '2024-10-28 10:52:14',
      user: 'System',
      role: 'Automated Process',
      action: 'Watchlist Update',
      module: 'Watchlist Management',
      entity: 'RBZ-Watchlist-v12',
      description: 'Automated update of RBZ sanctions watchlist - 45 new entries added',
      ipAddress: 'System',
      severity: 'Medium',
      status: 'Success'
    },
    {
      id: 'AUD-2024-010',
      timestamp: '2024-10-28 10:20:37',
      user: 'Farai Chikwanha',
      role: 'Compliance Manager',
      action: 'Failed Login Attempt',
      module: 'Authentication',
      entity: 'User-ID-567',
      description: 'Multiple failed login attempts detected',
      ipAddress: '41.215.73.22',
      severity: 'High',
      status: 'Failed'
    }
  ]);

  const [systemChanges] = useState([
    {
      timestamp: '2024-10-28 09:00:00',
      change: 'System Configuration Update',
      description: 'Updated transaction monitoring threshold for high-value alerts from $10,000 to $15,000',
      user: 'Admin User',
      approved: true
    },
    {
      timestamp: '2024-10-27 16:30:00',
      change: 'Rule Engine Modification',
      description: 'Added new rule for mobile money structuring detection (Ecocash/Innbucks)',
      user: 'Admin User',
      approved: true
    },
    {
      timestamp: '2024-10-26 14:15:00',
      change: 'User Role Assignment',
      description: 'Created new role: Junior AML Analyst with restricted permissions',
      user: 'Admin User',
      approved: true
    }
  ]);

  const getSeverityBadge = (severity) => {
    const badges = {
      'Critical': 'bg-red-100 text-red-800 border border-red-200',
      'High': 'bg-orange-100 text-orange-800 border border-orange-200',
      'Medium': 'bg-yellow-100 text-yellow-800 border border-yellow-200',
      'Low': 'bg-green-100 text-green-800 border border-green-200'
    };
    return badges[severity] || 'bg-gray-100 text-gray-800';
  };

  const getStatusBadge = (status) => {
    const badges = {
      'Success': 'bg-green-100 text-green-800 border border-green-200',
      'Failed': 'bg-red-100 text-red-800 border border-red-200',
      'Pending': 'bg-yellow-100 text-yellow-800 border border-yellow-200'
    };
    return badges[status] || 'bg-gray-100 text-gray-800';
  };

  const filteredLogs = auditLogs.filter(log => {
    const matchesSearch = searchTerm === '' || 
      log.user.toLowerCase().includes(searchTerm.toLowerCase()) ||
      log.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
      log.entity.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesAction = selectedAction === 'all' || log.action === selectedAction;
    
    return matchesSearch && matchesAction;
  });

  const uniqueActions = [...new Set(auditLogs.map(log => log.action))];

  return (
    <div className="p-3">
      <div className="mb-4">
        <h1 className="text-xl font-bold text-gray-900">Audit Trail</h1>
        <p className="text-xs text-gray-600 mt-1">Complete immutable log of all system activities and user actions for regulatory compliance</p>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-3 mb-4">
        <div className="bg-white p-3 border border-gray-200">
          <div className="text-xs text-gray-600">Total Events (Today)</div>
          <div className="text-2xl font-bold text-gray-900">247</div>
          <div className="text-xs text-green-600 mt-1">All logged successfully</div>
        </div>
        <div className="bg-white p-3 border border-gray-200">
          <div className="text-xs text-gray-600">Critical Actions</div>
          <div className="text-2xl font-bold text-red-600">12</div>
          <div className="text-xs text-red-600 mt-1">Requiring review</div>
        </div>
        <div className="bg-white p-3 border border-gray-200">
          <div className="text-xs text-gray-600">Failed Actions</div>
          <div className="text-2xl font-bold text-orange-600">3</div>
          <div className="text-xs text-orange-600 mt-1">Security alerts</div>
        </div>
        <div className="bg-white p-3 border border-gray-200">
          <div className="text-xs text-gray-600">Active Users</div>
          <div className="text-2xl font-bold text-gray-900">18</div>
          <div className="text-xs text-gray-600 mt-1">Currently logged in</div>
        </div>
      </div>

      {/* Tabs */}
      <div className="border-b border-gray-200 mb-3">
        <div className="flex space-x-1">
          {['all', 'critical', 'system', 'compliance'].map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`py-2 px-4 text-xs font-medium border-b-2 transition-colors ${
                activeTab === tab
                  ? 'border-blue-500 text-blue-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              }`}
            >
              {tab === 'all' && 'All Activities'}
              {tab === 'critical' && 'Critical Events'}
              {tab === 'system' && 'System Changes'}
              {tab === 'compliance' && 'Compliance Actions'}
            </button>
          ))}
        </div>
      </div>

      {/* Search and Filters */}
      <div className="bg-white border border-gray-200 p-3 mb-3">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          <div className="md:col-span-2">
            <label className="block text-xs font-medium text-gray-700 mb-1">Search Logs</label>
            <input
              type="text"
              placeholder="Search by user, entity, or description..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full px-2 py-1.5 border border-gray-300 text-xs"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-gray-700 mb-1">Filter by Action</label>
            <select
              value={selectedAction}
              onChange={(e) => setSelectedAction(e.target.value)}
              className="w-full px-2 py-1.5 border border-gray-300 text-xs"
            >
              <option value="all">All Actions</option>
              {uniqueActions.map(action => (
                <option key={action} value={action}>{action}</option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Tab Content */}
      <div className="bg-white border border-gray-200 p-3">
        {activeTab === 'all' && (
          <div className="space-y-3">
            <div className="flex justify-between items-center mb-3">
              <h2 className="text-sm font-semibold text-gray-900">All Audit Entries ({filteredLogs.length})</h2>
              <div className="flex gap-2">
                <button className="px-4 py-1.5 bg-white border border-gray-300 text-xs font-medium text-gray-700 hover:bg-gray-50">
                  Export CSV
                </button>
                <button className="px-4 py-1.5 bg-blue-600 text-white text-xs font-medium hover:bg-blue-700">
                  Download Report
                </button>
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-gray-200">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-3 py-2 text-left text-xs font-medium text-gray-700 uppercase tracking-wider">Timestamp</th>
                    <th className="px-3 py-2 text-left text-xs font-medium text-gray-700 uppercase tracking-wider">User</th>
                    <th className="px-3 py-2 text-left text-xs font-medium text-gray-700 uppercase tracking-wider">Action</th>
                    <th className="px-3 py-2 text-left text-xs font-medium text-gray-700 uppercase tracking-wider">Module</th>
                    <th className="px-3 py-2 text-left text-xs font-medium text-gray-700 uppercase tracking-wider">Entity</th>
                    <th className="px-3 py-2 text-left text-xs font-medium text-gray-700 uppercase tracking-wider">Description</th>
                    <th className="px-3 py-2 text-left text-xs font-medium text-gray-700 uppercase tracking-wider">Severity</th>
                    <th className="px-3 py-2 text-left text-xs font-medium text-gray-700 uppercase tracking-wider">Status</th>
                    <th className="px-3 py-2 text-left text-xs font-medium text-gray-700 uppercase tracking-wider">IP Address</th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  {filteredLogs.map((log) => (
                    <tr key={log.id} className="hover:bg-gray-50">
                      <td className="px-3 py-3 text-xs text-gray-900 whitespace-nowrap">{log.timestamp}</td>
                      <td className="px-3 py-3 text-xs">
                        <div className="font-medium text-gray-900">{log.user}</div>
                        <div className="text-gray-500">{log.role}</div>
                      </td>
                      <td className="px-3 py-3 text-xs font-medium text-blue-600">{log.action}</td>
                      <td className="px-3 py-3 text-xs text-gray-900">{log.module}</td>
                      <td className="px-3 py-3 text-xs font-medium text-gray-900">{log.entity}</td>
                      <td className="px-3 py-3 text-xs text-gray-600 max-w-xs">{log.description}</td>
                      <td className="px-3 py-3 text-xs">
                        <span className={`inline-block px-2 py-1 text-xs font-medium ${getSeverityBadge(log.severity)}`}>
                          {log.severity}
                        </span>
                      </td>
                      <td className="px-3 py-3 text-xs">
                        <span className={`inline-block px-2 py-1 text-xs font-medium ${getStatusBadge(log.status)}`}>
                          {log.status}
                        </span>
                      </td>
                      <td className="px-3 py-3 text-xs text-gray-600 whitespace-nowrap">{log.ipAddress}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {activeTab === 'critical' && (
          <div className="space-y-3">
            <h2 className="text-sm font-semibold text-gray-900 mb-3">Critical Security Events</h2>
            <p className="text-xs text-gray-600 mb-3">
              High-priority actions requiring management review and approval
            </p>

            <div className="space-y-2">
              {auditLogs.filter(log => log.severity === 'Critical').map((log) => (
                <div key={log.id} className="border border-red-200 bg-red-50 p-3">
                  <div className="flex justify-between items-start mb-2">
                    <div className="flex-1">
                      <div className="flex items-center gap-2">
                        <h3 className="text-sm font-semibold text-red-900">{log.action}</h3>
                        <span className={`px-2 py-0.5 text-xs font-medium ${getStatusBadge(log.status)}`}>
                          {log.status}
                        </span>
                      </div>
                      <p className="text-xs text-red-700 mt-1">{log.description}</p>
                    </div>
                  </div>
                  <div className="grid grid-cols-4 gap-2 mt-2 pt-2 border-t border-red-200">
                    <div>
                      <div className="text-xs text-red-700">User</div>
                      <div className="text-sm font-semibold text-red-900">{log.user}</div>
                    </div>
                    <div>
                      <div className="text-xs text-red-700">Module</div>
                      <div className="text-sm font-semibold text-red-900">{log.module}</div>
                    </div>
                    <div>
                      <div className="text-xs text-red-700">Timestamp</div>
                      <div className="text-sm font-semibold text-red-900">{log.timestamp}</div>
                    </div>
                    <div>
                      <div className="text-xs text-red-700">IP Address</div>
                      <div className="text-sm font-semibold text-red-900">{log.ipAddress}</div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'system' && (
          <div className="space-y-3">
            <h2 className="text-sm font-semibold text-gray-900 mb-3">System Configuration Changes</h2>
            <p className="text-xs text-gray-600 mb-3">
              Log of all system configuration modifications and administrative changes
            </p>

            <div className="space-y-2">
              {systemChanges.map((change, idx) => (
                <div key={idx} className="border border-gray-200 p-3">
                  <div className="flex justify-between items-start mb-2">
                    <div className="flex-1">
                      <h3 className="text-sm font-semibold text-gray-900">{change.change}</h3>
                      <p className="text-xs text-gray-600 mt-1">{change.description}</p>
                    </div>
                    <span className="px-2 py-1 text-xs font-medium bg-green-100 text-green-800 border border-green-200">
                      Approved
                    </span>
                  </div>
                  <div className="grid grid-cols-2 gap-2 mt-2 pt-2 border-t border-gray-200">
                    <div>
                      <div className="text-xs text-gray-500">Modified By</div>
                      <div className="text-sm font-semibold text-gray-900">{change.user}</div>
                    </div>
                    <div>
                      <div className="text-xs text-gray-500">Timestamp</div>
                      <div className="text-sm font-semibold text-gray-900">{change.timestamp}</div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'compliance' && (
          <div className="space-y-3">
            <h2 className="text-sm font-semibold text-gray-900 mb-3">RBZ Compliance Actions</h2>
            <p className="text-xs text-gray-600 mb-3">
              All compliance-related activities including STR filings, KYC reviews, and regulatory submissions
            </p>

            <div className="space-y-2">
              {auditLogs.filter(log => 
                log.module === 'STR Reporting' || 
                log.module === 'CDD/KYC' || 
                log.action === 'Case Escalation'
              ).map((log) => (
                <div key={log.id} className="border border-gray-200 p-3">
                  <div className="flex justify-between items-start mb-2">
                    <div className="flex-1">
                      <div className="flex items-center gap-2">
                        <h3 className="text-sm font-semibold text-gray-900">{log.action}</h3>
                        <span className={`px-2 py-0.5 text-xs font-medium ${getSeverityBadge(log.severity)}`}>
                          {log.severity}
                        </span>
                      </div>
                      <p className="text-xs text-gray-600 mt-1">{log.description}</p>
                    </div>
                  </div>
                  <div className="grid grid-cols-4 gap-2 mt-2 pt-2 border-t border-gray-200">
                    <div>
                      <div className="text-xs text-gray-500">User</div>
                      <div className="text-sm font-semibold text-gray-900">{log.user}</div>
                      <div className="text-xs text-gray-500">{log.role}</div>
                    </div>
                    <div>
                      <div className="text-xs text-gray-500">Module</div>
                      <div className="text-sm font-semibold text-gray-900">{log.module}</div>
                    </div>
                    <div>
                      <div className="text-xs text-gray-500">Entity</div>
                      <div className="text-sm font-semibold text-gray-900">{log.entity}</div>
                    </div>
                    <div>
                      <div className="text-xs text-gray-500">Timestamp</div>
                      <div className="text-sm font-semibold text-gray-900">{log.timestamp}</div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Audit Trail Integrity Notice */}
      <div className="mt-4 bg-blue-50 border border-blue-200 p-3">
        <div className="flex items-start gap-2">
          <svg className="h-5 w-5 text-blue-600 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
          </svg>
          <div>
            <h3 className="text-sm font-semibold text-blue-900">Audit Trail Integrity</h3>
            <p className="text-xs text-blue-700 mt-1">
              All entries are cryptographically secured and tamper-proof. This audit trail meets RBZ regulatory requirements for AML compliance record-keeping (7-year retention policy).
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AuditTrail;

