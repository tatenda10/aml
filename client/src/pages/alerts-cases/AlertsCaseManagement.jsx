import React, { useState } from 'react';

const AlertsCaseManagement = () => {
  const [activeView, setActiveView] = useState('alerts');
  
  const [alerts, setAlerts] = useState([
    {
      id: 'ALT001',
      timestamp: '2024-10-27 14:32:15',
      customer: 'Tendai Moyo (CUST001)',
      type: 'Large Cash Deposit',
      amount: 15000,
      bank: 'CBZ Bank',
      priority: 'high',
      description: 'Cash deposit of USD 15,000 exceeds threshold within 24 hours',
    },
    {
      id: 'ALT002',
      timestamp: '2024-10-27 13:15:42',
      customer: 'Nhaka Enterprises (CUST003)',
      type: 'Rapid Withdrawal Pattern',
      amount: 8000,
      bank: 'Steward Bank',
      priority: 'medium',
      description: '5 withdrawals of USD 8,000 total within 1 hour - potential structuring',
    },
    {
      id: 'ALT003',
      timestamp: '2024-10-27 11:20:10',
      customer: 'Rudo Chihota (CUST002)',
      type: 'Round Amount Transaction',
      amount: 10000,
      bank: 'CABS',
      priority: 'medium',
      description: 'Multiple round amount transactions - USD 10,000 exactly',
    },
    {
      id: 'ALT004',
      timestamp: '2024-10-27 09:45:30',
      customer: 'Farai Nyamande (CUST005)',
      type: 'Cross-Border Transfer',
      amount: 25000,
      bank: 'Stanbic Bank',
      priority: 'high',
      description: 'Large cross-border transfer to high-risk jurisdiction - USD 25,000',
    },
    {
      id: 'ALT005',
      timestamp: '2024-10-27 08:30:00',
      customer: 'Chipo Trading (CUST007)',
      type: 'Unusual Transaction Pattern',
      amount: 5000,
      bank: 'NMB Bank',
      priority: 'low',
      description: 'Transaction pattern deviation - multiple USD 5,000 transactions outside normal hours',
    },
  ]);
  
  const [cases, setCases] = useState([
    {
      id: 'CASE001',
      title: 'Suspicious Large Cash Deposits - CBZ Bank',
      customer: 'Tendai Moyo (CUST001)',
      assignedTo: 'Ruvimbo Nyathi',
      createdDate: '2024-10-20',
      priority: 'high',
      status: 'open',
      relatedAlerts: 3,
      notes: 2,
      attachments: 1,
      bank: 'CBZ Bank',
      amount: 15000,
      description: 'Multiple large cash deposits totaling USD 15,000 within a 48-hour period. Customer unable to provide adequate documentation for source of funds.',
      caseNotes: [
        { id: 1, author: 'Ruvimbo Nyathi', date: '2024-10-21 10:30', note: 'Initial investigation commenced. Requested additional documentation from customer.' },
        { id: 2, author: 'Ruvimbo Nyathi', date: '2024-10-22 14:15', note: 'Customer provided incomplete documentation. Escalating for enhanced due diligence.' },
      ],
    },
    {
      id: 'CASE002',
      title: 'Structuring Investigation - Steward Bank',
      customer: 'Nhaka Enterprises (CUST003)',
      assignedTo: 'Tapiwa Mpofu',
      createdDate: '2024-10-15',
      priority: 'medium',
      status: 'investigating',
      relatedAlerts: 5,
      notes: 8,
      attachments: 3,
      bank: 'Steward Bank',
      amount: 45000,
      description: 'Pattern of transactions just below reporting threshold detected over 2-week period. Total of USD 45,000 in multiple transactions ranging from USD 8,000-9,500.',
      caseNotes: [
        { id: 1, author: 'Tapiwa Mpofu', date: '2024-10-16 09:00', note: 'Case opened following automated alert. Transaction pattern analysis in progress.' },
        { id: 2, author: 'Tapiwa Mpofu', date: '2024-10-18 11:20', note: 'Interviewed customer representative. Explanations inconsistent with business profile.' },
        { id: 3, author: 'Tapiwa Mpofu', date: '2024-10-20 15:45', note: 'Requested bank statements for past 6 months. Awaiting response.' },
      ],
    },
  ]);

  const [selectedCase, setSelectedCase] = useState(null);
  const [viewMode, setViewMode] = useState(null); // 'view' or 'addNote'
  const [newNote, setNewNote] = useState('');

  const getPriorityBadge = (priority) => {
    const styles = {
      high: 'bg-red-100 text-red-800',
      medium: 'bg-yellow-100 text-yellow-800',
      low: 'bg-green-100 text-green-800',
    };
    return (
      <span className={`px-1.5 py-0.5 text-xs font-medium ${styles[priority]}`}>
        {priority.toUpperCase()}
      </span>
    );
  };

  const getStatusBadge = (status) => {
    const styles = {
      open: 'bg-blue-100 text-blue-800',
      investigating: 'bg-yellow-100 text-yellow-800',
      escalated: 'bg-orange-100 text-orange-800',
      closed: 'bg-green-100 text-green-800',
    };
    const labels = {
      open: 'Open',
      investigating: 'Investigating',
      escalated: 'Escalated',
      closed: 'Closed',
    };
    return (
      <span className={`px-1.5 py-0.5 text-xs font-medium ${styles[status]}`}>
        {labels[status]}
      </span>
    );
  };

  const handleOpenCase = (caseItem) => {
    setSelectedCase(caseItem);
    setViewMode('view');
  };

  const handleAddNote = (caseItem) => {
    setSelectedCase(caseItem);
    setViewMode('addNote');
    setNewNote('');
  };

  const handleCloseModal = () => {
    setViewMode(null);
    setSelectedCase(null);
    setNewNote('');
  };

  const handleSubmitNote = (e) => {
    e.preventDefault();
    if (newNote.trim() && selectedCase) {
      const currentUser = 'Ruvimbo Nyathi'; // In real app, get from auth context
      const timestamp = new Date().toISOString().slice(0, 16).replace('T', ' ');
      
      setCases(cases.map(c => 
        c.id === selectedCase.id 
          ? { 
              ...c, 
              notes: c.notes + 1,
              caseNotes: [...c.caseNotes, { 
                id: c.caseNotes.length + 1, 
                author: currentUser, 
                date: timestamp, 
                note: newNote 
              }]
            }
          : c
      ));
      alert('Note added successfully');
      handleCloseModal();
    }
  };

  return (
    <div className="p-3 max-w-7xl mx-auto">
      <div className="mb-4">
        <h1 className="text-xl font-bold text-gray-800 mb-1">
          Alerts & Case Management
        </h1>
        <p className="text-xs text-gray-600">
          Manage alerts, track investigations, and maintain audit trails
        </p>
      </div>

      {/* View Case Modal */}
      {viewMode === 'view' && selectedCase && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white p-4 max-w-4xl w-full mx-4 max-h-[90vh] overflow-y-auto">
            <div className="flex justify-between items-center mb-3">
              <h3 className="text-sm font-semibold text-gray-800">Case Details - {selectedCase.id}</h3>
              <button onClick={handleCloseModal} className="text-gray-500 hover:text-gray-700">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>

            <div className="space-y-3">
              {/* Case Header */}
              <div className="bg-gray-50 p-3 border border-gray-200">
                <h4 className="text-sm font-semibold text-gray-800 mb-2">{selectedCase.title}</h4>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-2 text-xs">
                  <div>
                    <label className="font-medium text-gray-600">Case ID:</label>
                    <p className="text-gray-900">{selectedCase.id}</p>
                  </div>
                  <div>
                    <label className="font-medium text-gray-600">Customer:</label>
                    <p className="text-gray-900">{selectedCase.customer}</p>
                  </div>
                  <div>
                    <label className="font-medium text-gray-600">Bank:</label>
                    <p className="text-gray-900">{selectedCase.bank}</p>
                  </div>
                  <div>
                    <label className="font-medium text-gray-600">Amount:</label>
                    <p className="text-gray-900 font-semibold">USD {selectedCase.amount.toLocaleString()}</p>
                  </div>
                  <div>
                    <label className="font-medium text-gray-600">Created Date:</label>
                    <p className="text-gray-900">{selectedCase.createdDate}</p>
                  </div>
                  <div>
                    <label className="font-medium text-gray-600">Assigned To:</label>
                    <p className="text-gray-900">{selectedCase.assignedTo}</p>
                  </div>
                  <div>
                    <label className="font-medium text-gray-600">Priority:</label>
                    <p>{getPriorityBadge(selectedCase.priority)}</p>
                  </div>
                  <div>
                    <label className="font-medium text-gray-600">Status:</label>
                    <p>{getStatusBadge(selectedCase.status)}</p>
                  </div>
                  <div>
                    <label className="font-medium text-gray-600">Related Alerts:</label>
                    <p className="text-gray-900">{selectedCase.relatedAlerts}</p>
                  </div>
                </div>
              </div>

              {/* Case Description */}
              <div>
                <label className="font-medium text-gray-600 text-xs">Case Description:</label>
                <p className="text-xs text-gray-900 mt-1 p-2 bg-gray-50 border border-gray-200">
                  {selectedCase.description}
                </p>
              </div>

              {/* Case Notes */}
              <div>
                <div className="flex justify-between items-center mb-2">
                  <label className="font-medium text-gray-600 text-xs">Case Notes ({selectedCase.caseNotes.length}):</label>
                  <button 
                    onClick={() => {
                      handleCloseModal();
                      handleAddNote(selectedCase);
                    }}
                    className="px-2 py-1 text-xs bg-blue-600 text-white hover:bg-blue-700"
                  >
                    Add Note
                  </button>
                </div>
                <div className="space-y-2 max-h-60 overflow-y-auto">
                  {selectedCase.caseNotes.map((note) => (
                    <div key={note.id} className="bg-gray-50 p-2 border border-gray-200">
                      <div className="flex justify-between items-start mb-1">
                        <span className="text-xs font-medium text-gray-800">{note.author}</span>
                        <span className="text-xs text-gray-500">{note.date}</span>
                      </div>
                      <p className="text-xs text-gray-900">{note.note}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Related Alerts Preview */}
              <div>
                <label className="font-medium text-gray-600 text-xs">Related Alerts:</label>
                <div className="bg-gray-50 p-2 border border-gray-200 mt-1">
                  <p className="text-xs text-gray-600">
                    {selectedCase.relatedAlerts} alerts linked to this case. 
                    <button className="text-blue-600 hover:text-blue-800 ml-1">View All Alerts</button>
                  </p>
                </div>
              </div>
            </div>

            <div className="flex justify-end space-x-2 mt-4">
              <button
                onClick={handleCloseModal}
                className="px-3 py-1.5 text-xs border border-gray-300 text-gray-700 hover:bg-gray-50"
              >
                Close
              </button>
              <button className="px-3 py-1.5 text-xs bg-green-600 text-white hover:bg-green-700">
                Update Status
              </button>
              <button className="px-3 py-1.5 text-xs bg-blue-600 text-white hover:bg-blue-700">
                Generate STR
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Add Note Modal */}
      {viewMode === 'addNote' && selectedCase && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white p-4 max-w-2xl w-full mx-4">
            <div className="flex justify-between items-center mb-3">
              <h3 className="text-sm font-semibold text-gray-800">Add Note to Case {selectedCase.id}</h3>
              <button onClick={handleCloseModal} className="text-gray-500 hover:text-gray-700">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>

            <div className="mb-3">
              <p className="text-xs text-gray-600 mb-1">Case: <span className="font-medium text-gray-900">{selectedCase.title}</span></p>
              <p className="text-xs text-gray-600">Customer: <span className="font-medium text-gray-900">{selectedCase.customer}</span></p>
            </div>

            <form onSubmit={handleSubmitNote}>
              <div className="mb-3">
                <label className="block text-xs font-medium text-gray-700 mb-1">
                  Case Note *
                </label>
                <textarea
                  value={newNote}
                  onChange={(e) => setNewNote(e.target.value)}
                  required
                  rows={6}
                  placeholder="Enter your case note here... Include any findings, observations, or actions taken."
                  className="w-full px-2 py-1.5 text-xs border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
                <p className="text-xs text-gray-500 mt-1">
                  This note will be added to the case audit trail with your name and timestamp.
                </p>
              </div>

              <div className="flex justify-end space-x-2">
                <button
                  type="button"
                  onClick={handleCloseModal}
                  className="px-3 py-1.5 text-xs border border-gray-300 text-gray-700 hover:bg-gray-50"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-3 py-1.5 text-xs bg-blue-600 text-white hover:bg-blue-700"
                >
                  Add Note
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-2 mb-3">
        <div className="bg-blue-50 p-2 border border-blue-200">
          <p className="text-xs text-gray-600 mb-0.5">Open Cases</p>
          <p className="text-lg font-bold text-blue-600">
            {cases.filter(c => c.status === 'open').length}
          </p>
        </div>

        <div className="bg-yellow-50 p-2 border border-yellow-200">
          <p className="text-xs text-gray-600 mb-0.5">Investigating</p>
          <p className="text-lg font-bold text-yellow-600">
            {cases.filter(c => c.status === 'investigating').length}
          </p>
        </div>

        <div className="bg-orange-50 p-2 border border-orange-200">
          <p className="text-xs text-gray-600 mb-0.5">Escalated</p>
          <p className="text-lg font-bold text-orange-600">
            {cases.filter(c => c.status === 'escalated').length}
          </p>
        </div>

        <div className="bg-red-50 p-2 border border-red-200">
          <p className="text-xs text-gray-600 mb-0.5">High Priority</p>
          <p className="text-lg font-bold text-red-600">
            {cases.filter(c => c.priority === 'high').length}
          </p>
        </div>
      </div>

      {/* View Toggle */}
      <div className="bg-white shadow-md mb-3">
        <div className="border-b border-gray-200">
          <nav className="flex -mb-px">
            <button
              onClick={() => setActiveView('alerts')}
              className={`py-2 px-4 text-xs font-medium border-b-2 transition-colors ${
                activeView === 'alerts'
                  ? 'border-blue-600 text-blue-600'
                  : 'border-transparent text-gray-600 hover:text-gray-800 hover:border-gray-300'
              }`}
            >
              Alert Queue
            </button>
            <button
              onClick={() => setActiveView('cases')}
              className={`py-2 px-4 text-xs font-medium border-b-2 transition-colors ${
                activeView === 'cases'
                  ? 'border-blue-600 text-blue-600'
                  : 'border-transparent text-gray-600 hover:text-gray-800 hover:border-gray-300'
              }`}
            >
              Case Management
            </button>
          </nav>
        </div>

        <div className="p-3">
          {activeView === 'alerts' ? (
            <div>
              <div className="flex justify-between items-center mb-2">
                <h2 className="text-sm font-semibold text-gray-800">Alert Queue ({alerts.length} pending)</h2>
                <button className="px-3 py-1.5 text-xs bg-gray-200 text-gray-700 hover:bg-gray-300 transition-colors">
                  Bulk Actions
                </button>
              </div>
              
              {/* Alerts List */}
              <div className="space-y-2">
                {alerts.map((alert) => (
                  <div key={alert.id} className="bg-gray-50 border border-gray-200 p-3 hover:border-blue-300 transition-colors">
                    <div className="flex justify-between items-start mb-2">
                      <div className="flex-1">
                        <div className="flex items-center space-x-2 mb-1">
                          <h3 className="text-sm font-medium text-gray-800">{alert.type}</h3>
                          {getPriorityBadge(alert.priority)}
                        </div>
                        <p className="text-xs text-gray-600 mb-0.5">{alert.description}</p>
                        <p className="text-xs text-gray-500">Alert ID: {alert.id} | {alert.timestamp}</p>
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
                        <span className="text-gray-600">Bank:</span>
                        <span className="ml-1 font-medium text-gray-900">{alert.bank}</span>
                      </div>
                    </div>

                    <div className="mt-2 flex space-x-1">
                      <button className="px-2 py-1 bg-blue-600 text-white text-xs hover:bg-blue-700">
                        Create Case
                      </button>
                      <button className="px-2 py-1 bg-green-600 text-white text-xs hover:bg-green-700">
                        Investigate
                      </button>
                      <button className="px-2 py-1 bg-gray-200 text-gray-800 text-xs hover:bg-gray-300">
                        View Details
                      </button>
                      <button className="px-2 py-1 bg-gray-200 text-gray-800 text-xs hover:bg-gray-300">
                        Dismiss
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ) : (
            <div>
              <div className="flex justify-between items-center mb-2">
                <h2 className="text-sm font-semibold text-gray-800">Active Cases</h2>
                <button className="px-3 py-1.5 text-xs bg-blue-600 text-white hover:bg-blue-700 transition-colors">
                  Create New Case
                </button>
              </div>

              {/* Cases List */}
              <div className="space-y-2">
                {cases.map((caseItem) => (
                  <div
                    key={caseItem.id}
                    className="bg-gray-50 border border-gray-200 p-3 hover:border-blue-300 transition-colors cursor-pointer"
                    onClick={() => setSelectedCase(caseItem)}
                  >
                    <div className="flex justify-between items-start mb-2">
                      <div className="flex-1">
                        <div className="flex items-center space-x-2 mb-1">
                          <h3 className="text-sm font-medium text-gray-800">{caseItem.title}</h3>
                          {getPriorityBadge(caseItem.priority)}
                          {getStatusBadge(caseItem.status)}
                        </div>
                        <p className="text-xs text-gray-600">Case ID: {caseItem.id}</p>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-2 mb-2 text-xs">
                      <div>
                        <span className="text-gray-600">Customer:</span>
                        <span className="ml-1 font-medium text-gray-900">{caseItem.customer}</span>
                      </div>
                      <div>
                        <span className="text-gray-600">Assigned To:</span>
                        <span className="ml-1 font-medium text-gray-900">{caseItem.assignedTo}</span>
                      </div>
                      <div>
                        <span className="text-gray-600">Created:</span>
                        <span className="ml-1 font-medium text-gray-900">{caseItem.createdDate}</span>
                      </div>
                    </div>

                    <div className="flex items-center space-x-3 text-xs text-gray-600">
                      <span className="flex items-center">
                        <svg className="w-3 h-3 mr-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                        </svg>
                        {caseItem.relatedAlerts} alerts
                      </span>
                      <span className="flex items-center">
                        <svg className="w-3 h-3 mr-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 8h10M7 12h4m1 8l-4-4H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-3l-4 4z" />
                        </svg>
                        {caseItem.notes} notes
                      </span>
                      <span className="flex items-center">
                        <svg className="w-3 h-3 mr-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.172 7l-6.586 6.586a2 2 0 102.828 2.828l6.414-6.586a4 4 0 00-5.656-5.656l-6.415 6.585a6 6 0 108.486 8.486L20.5 13" />
                        </svg>
                        {caseItem.attachments} files
                      </span>
                    </div>

                    <div className="mt-2 flex space-x-1">
                      <button 
                        onClick={() => handleOpenCase(caseItem)}
                        className="px-2 py-1 bg-blue-600 text-white text-xs hover:bg-blue-700"
                      >
                        Open Case
                      </button>
                      <button 
                        onClick={() => handleAddNote(caseItem)}
                        className="px-2 py-1 bg-gray-200 text-gray-800 text-xs hover:bg-gray-300"
                      >
                        Add Note
                      </button>
                      <button className="px-2 py-1 bg-gray-200 text-gray-800 text-xs hover:bg-gray-300">
                        Reassign
                      </button>
                      {caseItem.status === 'investigating' && (
                        <button className="px-2 py-1 bg-orange-600 text-white text-xs hover:bg-orange-700">
                          Escalate
                        </button>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Audit Trail Section */}
      <div className="bg-white shadow-md p-3">
        <h2 className="text-sm font-semibold text-gray-800 mb-2">Recent Activity (Audit Trail)</h2>
        
        <div className="space-y-2">
          <div className="flex items-start p-2 bg-gray-50">
            <div className="w-1.5 h-1.5 bg-blue-600 rounded-full mt-1.5 mr-2"></div>
            <div className="flex-1">
              <p className="text-xs text-gray-800">
                <span className="font-medium">Ruvimbo Nyathi</span> updated case CASE001 status to "Open" - CBZ Bank
              </p>
              <p className="text-xs text-gray-500 mt-0.5">2024-10-27 14:30:00</p>
            </div>
          </div>

          <div className="flex items-start p-2 bg-gray-50">
            <div className="w-1.5 h-1.5 bg-green-600 rounded-full mt-1.5 mr-2"></div>
            <div className="flex-1">
              <p className="text-xs text-gray-800">
                <span className="font-medium">Tapiwa Mpofu</span> added note to case CASE002 - Steward Bank
              </p>
              <p className="text-xs text-gray-500 mt-0.5">2024-10-27 12:15:00</p>
            </div>
          </div>

          <div className="flex items-start p-2 bg-gray-50">
            <div className="w-1.5 h-1.5 bg-purple-600 rounded-full mt-1.5 mr-2"></div>
            <div className="flex-1">
              <p className="text-xs text-gray-800">
                <span className="font-medium">System</span> created new alert ALT003 - CABS
              </p>
              <p className="text-xs text-gray-500 mt-0.5">2024-10-27 11:20:00</p>
            </div>
          </div>
        </div>

        <button className="w-full mt-2 px-3 py-1.5 text-xs bg-gray-200 text-gray-700 hover:bg-gray-300 transition-colors">
          View Full Audit Trail
        </button>
      </div>
    </div>
  );
};

export default AlertsCaseManagement;

