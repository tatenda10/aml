import React, { useState } from 'react';

const WatchlistManagement = () => {
  const [watchlists, setWatchlists] = useState([
    {
      id: 1,
      name: 'RBZ High-Risk Entities',
      description: 'Reserve Bank of Zimbabwe - High-Risk Entities and Sanctioned Persons',
      type: 'Sanctions',
      entries: 342,
      lastUpdate: '2024-10-27 08:00:00',
      status: 'active',
      source: 'RBZ API',
      updateFrequency: 'Weekly',
      matches: 3,
    },
    {
      id: 2,
      name: 'Zimbabwe PEP Database',
      description: 'Politically Exposed Persons - Government Officials and Public Figures',
      type: 'PEP',
      entries: 1250,
      lastUpdate: '2024-10-26 12:00:00',
      status: 'active',
      source: 'RBZ Registry',
      updateFrequency: 'Monthly',
      matches: 12,
    },
    {
      id: 3,
      name: 'OFAC SDN List',
      description: 'US Office of Foreign Assets Control - Specially Designated Nationals',
      type: 'Sanctions',
      entries: 12450,
      lastUpdate: '2024-10-25 10:30:00',
      status: 'active',
      source: 'External API',
      updateFrequency: 'Daily',
      matches: 5,
    },
    {
      id: 4,
      name: 'UN Sanctions List',
      description: 'United Nations Security Council Consolidated Sanctions',
      type: 'Sanctions',
      entries: 3240,
      lastUpdate: '2024-10-27 09:15:00',
      status: 'active',
      source: 'External API',
      updateFrequency: 'Weekly',
      matches: 2,
    },
    {
      id: 5,
      name: 'Zimbabwe Adverse Media',
      description: 'Negative news screening for local entities and individuals',
      type: 'Adverse Media',
      entries: 567,
      lastUpdate: '2024-10-27 14:20:00',
      status: 'active',
      source: 'Manual',
      updateFrequency: 'Daily',
      matches: 8,
    },
    {
      id: 6,
      name: 'Internal Bank Watchlist',
      description: 'RBZ-specific watchlist for flagged customers and entities',
      type: 'Internal',
      entries: 78,
      lastUpdate: '2024-10-27 15:30:00',
      status: 'active',
      source: 'Manual',
      updateFrequency: 'As needed',
      matches: 15,
    },
  ]);

  const [showImportForm, setShowImportForm] = useState(false);
  const [selectedList, setSelectedList] = useState(null);

  const getStatusBadge = (status) => {
    const styles = {
      active: 'bg-green-100 text-green-800',
      updating: 'bg-blue-100 text-blue-800',
      error: 'bg-red-100 text-red-800',
      inactive: 'bg-gray-100 text-gray-800',
    };
    return (
      <span className={`px-1.5 py-0.5 text-xs font-medium ${styles[status]}`}>
        {status.toUpperCase()}
      </span>
    );
  };

  const getTypeBadge = (type) => {
    const styles = {
      Sanctions: 'bg-red-100 text-red-800',
      PEP: 'bg-orange-100 text-orange-800',
      'Adverse Media': 'bg-yellow-100 text-yellow-800',
      Internal: 'bg-blue-100 text-blue-800',
    };
    return (
      <span className={`px-1.5 py-0.5 text-xs font-medium ${styles[type]}`}>
        {type}
      </span>
    );
  };

  return (
    <div className="p-3 max-w-7xl mx-auto">
      <div className="mb-4">
        <h1 className="text-xl font-bold text-gray-800 mb-1">
          Watchlist Management
        </h1>
        <p className="text-xs text-gray-600">
          Maintain and update watchlists from RBZ, international sources, and internal databases
        </p>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-2 mb-3">
        <div className="bg-green-50 p-2 border border-green-200">
          <p className="text-xs text-gray-600 mb-0.5">Active Lists</p>
          <p className="text-lg font-bold text-green-600">
            {watchlists.filter(w => w.status === 'active').length}
          </p>
        </div>

        <div className="bg-blue-50 p-2 border border-blue-200">
          <p className="text-xs text-gray-600 mb-0.5">Total Entries</p>
          <p className="text-lg font-bold text-blue-600">
            {watchlists.reduce((sum, w) => sum + w.entries, 0).toLocaleString()}
          </p>
        </div>

        <div className="bg-purple-50 p-2 border border-purple-200">
          <p className="text-xs text-gray-600 mb-0.5">Total Matches</p>
          <p className="text-lg font-bold text-purple-600">
            {watchlists.reduce((sum, w) => sum + w.matches, 0)}
          </p>
        </div>

        <div className="bg-orange-50 p-2 border border-orange-200">
          <p className="text-xs text-gray-600 mb-0.5">RBZ Sources</p>
          <p className="text-lg font-bold text-orange-600">
            {watchlists.filter(w => w.source.includes('RBZ')).length}
          </p>
        </div>
      </div>

      <div className="flex justify-between items-center mb-3">
        <h2 className="text-sm font-semibold text-gray-800">Active Watchlists</h2>
        <div className="flex space-x-1">
          <button
            onClick={() => setShowImportForm(!showImportForm)}
            className="px-3 py-1.5 text-xs bg-green-600 text-white hover:bg-green-700 transition-colors"
          >
            Import List
          </button>
          <button className="px-3 py-1.5 text-xs bg-blue-600 text-white hover:bg-blue-700 transition-colors">
            Create Custom List
          </button>
        </div>
      </div>

      {/* Import Form */}
      {showImportForm && (
        <div className="bg-white shadow-md p-3 mb-3">
          <h3 className="text-sm font-medium text-gray-800 mb-2">Import Watchlist</h3>
          
          <form className="space-y-2">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
              <div>
                <label className="block text-xs font-medium text-gray-700 mb-1">
                  List Name *
                </label>
                <input
                  type="text"
                  placeholder="e.g., SADC Sanctions List"
                  className="w-full px-2 py-1.5 text-xs border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-gray-700 mb-1">
                  List Type *
                </label>
                <select className="w-full px-2 py-1.5 text-xs border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-transparent">
                  <option value="">Select type</option>
                  <option value="sanctions">Sanctions</option>
                  <option value="pep">PEP</option>
                  <option value="adverse_media">Adverse Media</option>
                  <option value="internal">Internal</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-medium text-gray-700 mb-1">
                  Source Type *
                </label>
                <select className="w-full px-2 py-1.5 text-xs border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-transparent">
                  <option value="">Select source</option>
                  <option value="file">File Upload (CSV/XML)</option>
                  <option value="rbz">RBZ API</option>
                  <option value="api">External API</option>
                  <option value="manual">Manual Entry</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-medium text-gray-700 mb-1">
                  Update Frequency
                </label>
                <select className="w-full px-2 py-1.5 text-xs border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-transparent">
                  <option value="manual">Manual</option>
                  <option value="daily">Daily</option>
                  <option value="weekly">Weekly</option>
                  <option value="monthly">Monthly</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-xs font-medium text-gray-700 mb-1">
                Upload File
              </label>
              <input
                type="file"
                accept=".csv,.xml,.txt"
                className="w-full px-2 py-1.5 text-xs border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
              <p className="text-xs text-gray-500 mt-1">Supported formats: CSV, XML, TXT</p>
            </div>

            <div className="flex justify-end space-x-2">
              <button
                type="button"
                onClick={() => setShowImportForm(false)}
                className="px-3 py-1.5 text-xs border border-gray-300 text-gray-700 hover:bg-gray-50 transition-colors"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-3 py-1.5 text-xs bg-blue-600 text-white hover:bg-blue-700 transition-colors"
              >
                Import Watchlist
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Watchlists Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-3">
        {watchlists.map((list) => (
          <div key={list.id} className="bg-white border border-gray-200 p-3 hover:border-blue-300 transition-colors">
            <div className="flex justify-between items-start mb-2">
              <div className="flex-1">
                <div className="flex items-center space-x-2 mb-1">
                  <h3 className="text-sm font-medium text-gray-800">{list.name}</h3>
                  {getTypeBadge(list.type)}
                  {getStatusBadge(list.status)}
                </div>
                <p className="text-xs text-gray-600">{list.description}</p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-2 mb-2 text-xs">
              <div>
                <span className="text-gray-600">Entries:</span>
                <span className="ml-1 font-medium text-gray-900">{list.entries.toLocaleString()}</span>
              </div>
              <div>
                <span className="text-gray-600">Matches:</span>
                <span className="ml-1 font-medium text-blue-600">{list.matches}</span>
              </div>
              <div>
                <span className="text-gray-600">Source:</span>
                <span className="ml-1 font-medium text-gray-900">{list.source}</span>
              </div>
              <div>
                <span className="text-gray-600">Update:</span>
                <span className="ml-1 font-medium text-gray-900">{list.updateFrequency}</span>
              </div>
            </div>

            <div className="mb-2 text-xs">
              <span className="text-gray-600">Last Update:</span>
              <span className="ml-1 font-medium text-gray-900">{list.lastUpdate}</span>
            </div>

            <div className="flex space-x-1">
              <button className="px-2 py-1 bg-blue-600 text-white text-xs hover:bg-blue-700">
                Update Now
              </button>
              <button className="px-2 py-1 bg-gray-200 text-gray-800 text-xs hover:bg-gray-300">
                View Entries
              </button>
              <button className="px-2 py-1 bg-gray-200 text-gray-800 text-xs hover:bg-gray-300">
                Settings
              </button>
              <button 
                onClick={() => setSelectedList(list)}
                className="px-2 py-1 bg-gray-200 text-gray-800 text-xs hover:bg-gray-300"
              >
                Test Match
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Matching Engine Configuration */}
      <div className="mt-3 bg-white shadow-md p-3">
        <h2 className="text-sm font-semibold text-gray-800 mb-2">Matching Engine Configuration</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          <div>
            <h3 className="text-xs font-medium text-gray-700 mb-2">Fuzzy Matching Settings</h3>
            <div className="space-y-2">
              <div>
                <label className="flex items-center justify-between text-xs text-gray-700 mb-1">
                  <span>Minimum Match Score</span>
                  <span className="font-medium">85%</span>
                </label>
                <input type="range" min="50" max="100" value="85" className="w-full" />
              </div>
              
              <div className="flex items-center justify-between py-1.5">
                <span className="text-xs text-gray-700">Phonetic Matching</span>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input type="checkbox" className="sr-only peer" defaultChecked />
                  <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
                </label>
              </div>

              <div className="flex items-center justify-between py-1.5">
                <span className="text-xs text-gray-700">Case Sensitive</span>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input type="checkbox" className="sr-only peer" />
                  <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
                </label>
              </div>

              <div className="flex items-center justify-between py-1.5">
                <span className="text-xs text-gray-700">Match National IDs</span>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input type="checkbox" className="sr-only peer" defaultChecked />
                  <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
                </label>
              </div>
            </div>
          </div>

          <div>
            <h3 className="text-xs font-medium text-gray-700 mb-2">Match Rules</h3>
            <div className="space-y-1.5 text-xs">
              <div className="flex items-center p-1.5 bg-gray-50">
                <input type="checkbox" className="mr-2" defaultChecked />
                <span className="text-gray-700">Match full name</span>
              </div>
              <div className="flex items-center p-1.5 bg-gray-50">
                <input type="checkbox" className="mr-2" defaultChecked />
                <span className="text-gray-700">Match aliases & nicknames</span>
              </div>
              <div className="flex items-center p-1.5 bg-gray-50">
                <input type="checkbox" className="mr-2" defaultChecked />
                <span className="text-gray-700">Match date of birth</span>
              </div>
              <div className="flex items-center p-1.5 bg-gray-50">
                <input type="checkbox" className="mr-2" defaultChecked />
                <span className="text-gray-700">Match Zimbabwe National ID</span>
              </div>
              <div className="flex items-center p-1.5 bg-gray-50">
                <input type="checkbox" className="mr-2" />
                <span className="text-gray-700">Match address</span>
              </div>
              <div className="flex items-center p-1.5 bg-gray-50">
                <input type="checkbox" className="mr-2" />
                <span className="text-gray-700">Match passport numbers</span>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-3 flex justify-end">
          <button className="px-3 py-1.5 text-xs bg-blue-600 text-white hover:bg-blue-700 transition-colors">
            Save Configuration
          </button>
        </div>
      </div>
    </div>
  );
};

export default WatchlistManagement;

