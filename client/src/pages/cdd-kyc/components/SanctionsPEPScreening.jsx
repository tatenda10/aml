import React, { useState } from 'react';

const SanctionsPEPScreening = () => {
  const [formData, setFormData] = useState({
    fullName: '',
    dateOfBirth: '',
    nationality: '',
    idNumber: '',
  });
  const [searchResults, setSearchResults] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [screeningHistory, setScreeningHistory] = useState([]);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSearch = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setSearchResults(null);

    try {
      // Build URL with query parameters for checkIndividual
      const params = new URLSearchParams({
        names: formData.fullName,
        fuzzy_search: '1',
      });

      const response = await fetch(`https://api.dilisense.com/v1/checkIndividual?${params}`, {
        method: 'GET',
        headers: {
          'x-api-key': '1yk1zHCKVs3BWEOYjmQIs5bwK1yjn8Nb2Gwri9Sl',
        },
      });

      if (!response.ok) {
        const errorText = await response.text();
        throw new Error(`API Error: ${response.status} ${response.statusText}`);
      }

      // Get the response as text first to check what we're receiving
      const responseText = await response.text();
      console.log('Raw API Response:', responseText.substring(0, 200)); // Debug log
      
      let data;
      try {
        data = JSON.parse(responseText);
      } catch (parseError) {
        console.error('Failed to parse JSON:', parseError);
        throw new Error('Invalid response from API - expected JSON but received: ' + responseText.substring(0, 100));
      }
      
      console.log('Parsed API Response:', data); // Debug log
      
      // Transform API response to our format
      let allMatches = [];
      
      // Handle both array and object responses
      if (Array.isArray(data)) {
        // If data is an array of matches
        allMatches = data.map(match => ({
          type: match.source_type || match.type || 'Unknown',
          list: match.source_id || match.source_name || 'N/A',
          name: match.name || 'Unknown',
          matchScore: match.score ? Math.round(match.score * 100) : 95,
          details: match.remarks || match.program || match.listing_notes || 'No additional details',
          dateAdded: match.listed_on || match.date || 'N/A',
          nationality: (match.nationalities && match.nationalities.join(', ')) || match.citizenship || 'N/A',
          aliases: match.alias_names || match.aliases || [],
          dob: match.date_of_birth || match.dob || 'N/A',
          gender: match.gender || 'N/A',
        }));
      } else if (data && typeof data === 'object') {
        // If data has found_records, results, hits, or matches property
        const results = data.found_records || data.results || data.hits || data.matches || [];
        if (Array.isArray(results)) {
          allMatches = results.map(match => ({
            type: match.source_type || match.entity_type || match.type || 'Unknown',
            list: match.source_id || match.source_name || 'N/A',
            name: match.name || 'Unknown',
            matchScore: match.score ? Math.round(match.score * 100) : 95,
            details: match.remarks || match.program || match.listing_notes || match.description || 'No additional details',
            dateAdded: match.listed_on || match.date || 'N/A',
            nationality: (match.nationalities && match.nationalities.join(', ')) || match.citizenship || match.country || 'N/A',
            aliases: match.alias_names || match.aliases || [],
            dob: match.date_of_birth || match.dob || 'N/A',
            gender: match.gender || 'N/A',
          }));
        }
      }
      
      const hasMatches = allMatches.length > 0;
      const transformedResults = {
        query: formData.fullName,
        totalMatches: allMatches.length,
        matches: allMatches.slice(0, 50),
        overallStatus: hasMatches ? 'match_found' : 'clear',
      };

      setSearchResults(transformedResults);

      // Add to screening history
      const historyEntry = {
        id: Date.now(),
        customer: formData.fullName,
        date: new Date().toISOString().split('T')[0],
        time: new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' }),
        listsScreened: 'Sanctions, PEP, Criminal Lists',
        result: hasMatches ? 'Matches Found' : 'Clear',
        matchCount: allMatches.length,
      };
      setScreeningHistory(prev => [historyEntry, ...prev].slice(0, 10));

    } catch (err) {
      console.error('Screening error:', err);
      setError(err.message || 'Failed to perform screening. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const screeningLists = [
    { name: 'OFAC SDN', description: 'US Treasury Specially Designated Nationals', status: 'active' },
    { name: 'UN Sanctions', description: 'United Nations Security Council Sanctions', status: 'active' },
    { name: 'EU Sanctions', description: 'European Union Consolidated Sanctions', status: 'active' },
    { name: 'UK Sanctions', description: 'UK Office of Financial Sanctions', status: 'active' },
    { name: 'PEP Database', description: 'Politically Exposed Persons (Global)', status: 'active' },
    { name: 'Criminal Lists', description: 'Interpol & Criminal Watchlists', status: 'active' },
  ];

  return (
    <div>
      <h2 className="text-lg font-semibold text-gray-800 mb-3">Sanctions & PEP Screening</h2>
      
      <div className="space-y-3">
        {/* Search Form */}
        <div className="bg-gray-50 p-3">
          <form onSubmit={handleSearch} className="space-y-2">
            <div>
              <label className="block text-xs font-medium text-gray-700 mb-1">
                Enter Customer Name to Screen
              </label>
              <input
                type="text"
                name="fullName"
                value={formData.fullName}
                onChange={handleInputChange}
                placeholder="e.g., Vladimir Putin, Tendai Moyo"
                required
                className="w-full px-2 py-1.5 text-xs border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>

            {error && (
              <div className="bg-red-100 border border-red-300 p-2">
                <p className="text-xs text-red-800">{error}</p>
              </div>
            )}

            <button
              type="submit"
              disabled={loading || !formData.fullName}
              className="w-full px-4 py-1.5 text-xs bg-blue-600 text-white hover:bg-blue-700 transition-colors disabled:bg-gray-400 disabled:cursor-not-allowed"
            >
              {loading ? 'Screening...' : 'Screen Against All Lists'}
            </button>
          </form>
        </div>

          {/* Screening Results */}
          {searchResults && (
            <div className="bg-gray-50 p-3">
              <h3 className="text-sm font-medium text-gray-800 mb-2">
                Screening Results - {searchResults.query}
                {searchResults.totalMatches > 0 && (
                  <span className="ml-2 px-1.5 py-0.5 bg-red-100 text-red-800 text-xs">
                    {searchResults.totalMatches} match{searchResults.totalMatches !== 1 ? 'es' : ''} found
                  </span>
                )}
              </h3>
              
              <div className={`p-2 mb-2 ${
                searchResults.overallStatus === 'clear' 
                  ? 'bg-green-100 border border-green-300' 
                  : 'bg-red-100 border border-red-300'
              }`}>
                <div className="flex items-center">
                  <svg
                    className={`w-4 h-4 mr-1 ${
                      searchResults.overallStatus === 'clear' ? 'text-green-600' : 'text-red-600'
                    }`}
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    {searchResults.overallStatus === 'clear' ? (
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                    ) : (
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                    )}
                  </svg>
                  <span className={`text-xs font-medium ${
                    searchResults.overallStatus === 'clear' ? 'text-green-800' : 'text-red-800'
                  }`}>
                    {searchResults.overallStatus === 'clear' 
                      ? '✓ No matches found - Customer cleared for onboarding' 
                      : '⚠ Potential matches found - Enhanced due diligence required'}
                  </span>
                </div>
              </div>

              {searchResults.matches.length > 0 && (
                <div className="space-y-2">
                  {searchResults.matches.map((match, index) => (
                    <div key={index} className="bg-white p-2 border border-gray-200">
                      <div className="flex justify-between items-start mb-1">
                        <div>
                          <span className="text-xs font-medium text-gray-800">{match.name}</span>
                          <span className="ml-1 px-1.5 py-0.5 bg-orange-100 text-orange-800 text-xs">
                            {match.type}
                          </span>
                        </div>
                        <span className="text-xs font-medium text-blue-600">
                          {match.matchScore}% match
                        </span>
                      </div>
                      <div className="text-xs space-y-0.5">
                        <div className="flex justify-between">
                          <span className="text-gray-600">Source:</span>
                          <span className="font-medium">{match.list}</span>
                        </div>
                        {match.dob && match.dob !== 'N/A' && (
                          <div className="flex justify-between">
                            <span className="text-gray-600">Date of Birth:</span>
                            <span className="font-medium">{match.dob}</span>
                          </div>
                        )}
                        {match.gender && match.gender !== 'N/A' && (
                          <div className="flex justify-between">
                            <span className="text-gray-600">Gender:</span>
                            <span className="font-medium capitalize">{match.gender}</span>
                          </div>
                        )}
                        <div className="flex justify-between">
                          <span className="text-gray-600">Nationality:</span>
                          <span className="font-medium">{match.nationality}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-600">Details:</span>
                          <span className="font-medium text-right">{match.details}</span>
                        </div>
                        {match.aliases && match.aliases.length > 0 && (
                          <div className="mt-1">
                            <span className="text-gray-600">Aliases:</span>
                            <div className="mt-0.5 flex flex-wrap gap-1">
                              {match.aliases.slice(0, 5).map((alias, i) => (
                                <span key={i} className="px-1.5 py-0.5 bg-gray-100 text-gray-700 text-xs">
                                  {alias}
                                </span>
                              ))}
                              {match.aliases.length > 5 && (
                                <span className="px-1.5 py-0.5 bg-gray-200 text-gray-700 text-xs">
                                  +{match.aliases.length - 5} more
                                </span>
                              )}
                            </div>
                          </div>
                        )}
                      </div>
                      <div className="mt-2 flex space-x-1">
                        <button className="px-2 py-1 bg-green-100 text-green-800 text-xs hover:bg-green-200">
                          False Positive
                        </button>
                        <button className="px-2 py-1 bg-red-100 text-red-800 text-xs hover:bg-red-200">
                          True Match - Create Alert
                        </button>
                        <button className="px-2 py-1 bg-blue-100 text-blue-800 text-xs hover:bg-blue-200">
                          View Full Details
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

        {/* Screening History */}
        <div>
        <h3 className="text-sm font-medium text-gray-800 mb-2">Recent Screenings (Session History)</h3>
        <div className="bg-white border border-gray-200 overflow-hidden">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-3 py-2 text-left text-xs font-medium text-gray-500 uppercase">
                  Customer
                </th>
                <th className="px-3 py-2 text-left text-xs font-medium text-gray-500 uppercase">
                  Date & Time
                </th>
                <th className="px-3 py-2 text-left text-xs font-medium text-gray-500 uppercase">
                  Lists Screened
                </th>
                <th className="px-3 py-2 text-left text-xs font-medium text-gray-500 uppercase">
                  Result
                </th>
                <th className="px-3 py-2 text-left text-xs font-medium text-gray-500 uppercase">
                  Matches
                </th>
                <th className="px-3 py-2 text-left text-xs font-medium text-gray-500 uppercase">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {screeningHistory.length === 0 ? (
                <tr>
                  <td colSpan="6" className="px-3 py-3 text-center text-gray-500 text-xs">
                    No screening history available. Perform a screening to see results here.
                  </td>
                </tr>
              ) : (
                screeningHistory.map((entry) => (
                  <tr key={entry.id} className="hover:bg-gray-50">
                    <td className="px-3 py-2 whitespace-nowrap text-xs font-medium text-gray-900">
                      {entry.customer}
                    </td>
                    <td className="px-3 py-2 whitespace-nowrap text-xs text-gray-600">
                      {entry.date} {entry.time}
                    </td>
                    <td className="px-3 py-2 text-xs text-gray-600">
                      {entry.listsScreened}
                    </td>
                    <td className="px-3 py-2 whitespace-nowrap text-xs">
                      <span className={`px-1.5 py-0.5 font-medium ${
                        entry.result === 'Clear' 
                          ? 'bg-green-100 text-green-800' 
                          : 'bg-red-100 text-red-800'
                      }`}>
                        {entry.result}
                      </span>
                    </td>
                    <td className="px-3 py-2 whitespace-nowrap text-xs text-center text-gray-900 font-medium">
                      {entry.matchCount}
                    </td>
                    <td className="px-3 py-2 whitespace-nowrap text-xs space-x-1">
                      <button className="text-blue-600 hover:text-blue-800 font-medium">
                        View Details
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
        </div>

        {/* Active Screening Lists */}
        <div className="bg-gray-50 p-3">
          <h3 className="text-sm font-medium text-gray-800 mb-2">Active Screening Lists</h3>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-2">
            {screeningLists.map((list, index) => (
              <div key={index} className="bg-white p-2 border border-gray-200">
                <div className="flex justify-between items-start mb-0.5">
                  <span className="font-medium text-gray-800 text-xs">{list.name}</span>
                  <span className="px-1.5 py-0.5 bg-green-100 text-green-800 text-xs font-medium">
                    {list.status.toUpperCase()}
                  </span>
                </div>
                <p className="text-xs text-gray-600">{list.description}</p>
              </div>
            ))}
          </div>

          <button className="w-full mt-2 px-3 py-1.5 text-xs bg-gray-200 text-gray-700 hover:bg-gray-300 transition-colors">
            Update Lists
          </button>
        </div>
      </div>
    </div>
  );
};

export default SanctionsPEPScreening;

