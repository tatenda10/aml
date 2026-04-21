import React, { useState } from 'react';

const RiskScoringEngine = () => {
  const [selectedCustomer, setSelectedCustomer] = useState(null);

  const riskFactors = [
    { name: 'Customer Type', weight: 15, score: 0 },
    { name: 'Country Risk', weight: 20, score: 0 },
    { name: 'Product/Service Risk', weight: 15, score: 0 },
    { name: 'Transaction Volume', weight: 20, score: 0 },
    { name: 'Source of Funds', weight: 15, score: 0 },
    { name: 'PEP Status', weight: 15, score: 0 },
  ];

  const [factors, setFactors] = useState(riskFactors);

  const calculateTotalRisk = () => {
    const total = factors.reduce((sum, factor) => {
      return sum + (factor.score * factor.weight / 100);
    }, 0);
    return Math.round(total);
  };

  const getRiskLevel = (score) => {
    if (score < 30) return { level: 'Low', color: 'green' };
    if (score < 60) return { level: 'Medium', color: 'yellow' };
    return { level: 'High', color: 'red' };
  };

  const handleScoreChange = (index, value) => {
    const newFactors = [...factors];
    newFactors[index].score = parseInt(value) || 0;
    setFactors(newFactors);
  };

  const totalRisk = calculateTotalRisk();
  const riskInfo = getRiskLevel(totalRisk);

  return (
    <div>
      <h2 className="text-lg font-semibold text-gray-800 mb-3">Risk Scoring Engine</h2>
      
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-3">
        {/* Risk Factors */}
        <div className="lg:col-span-2 bg-gray-50 p-3">
          <h3 className="text-sm font-medium text-gray-800 mb-2">Risk Factors Assessment</h3>
          
          <div className="space-y-2">
            {factors.map((factor, index) => (
              <div key={index} className="bg-white p-2">
                <div className="flex justify-between items-center mb-1">
                  <span className="text-xs font-medium text-gray-700">{factor.name}</span>
                  <span className="text-xs text-gray-500">Weight: {factor.weight}%</span>
                </div>
                <div className="flex items-center space-x-2">
                  <input
                    type="range"
                    min="0"
                    max="100"
                    value={factor.score}
                    onChange={(e) => handleScoreChange(index, e.target.value)}
                    className="flex-1"
                  />
                  <span className="text-sm font-semibold text-blue-600 w-8 text-right">
                    {factor.score}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Risk Score Summary */}
        <div className="space-y-3">
          <div className="bg-gray-50 p-3">
            <h3 className="text-sm font-medium text-gray-800 mb-2">Overall Risk Score</h3>
            
            <div className="text-center">
              <div className={`inline-flex items-center justify-center w-24 h-24 rounded-full bg-${riskInfo.color}-100 mb-2`}>
                <span className={`text-2xl font-bold text-${riskInfo.color}-600`}>
                  {totalRisk}
                </span>
              </div>
              
              <div className={`inline-block px-2 py-1 rounded-full bg-${riskInfo.color}-100 text-${riskInfo.color}-800 text-xs font-medium`}>
                {riskInfo.level} Risk
              </div>
            </div>

            <div className="mt-3 space-y-1">
              <div className="flex justify-between text-xs">
                <span className="text-gray-600">Low Risk:</span>
                <span className="text-green-600 font-medium">0-29</span>
              </div>
              <div className="flex justify-between text-xs">
                <span className="text-gray-600">Medium Risk:</span>
                <span className="text-yellow-600 font-medium">30-59</span>
              </div>
              <div className="flex justify-between text-xs">
                <span className="text-gray-600">High Risk:</span>
                <span className="text-red-600 font-medium">60-100</span>
              </div>
            </div>
          </div>

          <div className="bg-gray-50 p-3">
            <h3 className="text-sm font-medium text-gray-800 mb-2">Recommended Actions</h3>
            
            <ul className="space-y-1 text-xs">
              {riskInfo.level === 'Low' && (
                <>
                  <li className="flex items-start">
                    <span className="text-green-600 mr-2">•</span>
                    <span>Standard monitoring</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-green-600 mr-2">•</span>
                    <span>Annual KYC review</span>
                  </li>
                </>
              )}
              {riskInfo.level === 'Medium' && (
                <>
                  <li className="flex items-start">
                    <span className="text-yellow-600 mr-2">•</span>
                    <span>Enhanced monitoring</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-yellow-600 mr-2">•</span>
                    <span>Semi-annual KYC review</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-yellow-600 mr-2">•</span>
                    <span>Transaction threshold alerts</span>
                  </li>
                </>
              )}
              {riskInfo.level === 'High' && (
                <>
                  <li className="flex items-start">
                    <span className="text-red-600 mr-2">•</span>
                    <span>Enhanced due diligence required</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-red-600 mr-2">•</span>
                    <span>Quarterly KYC review</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-red-600 mr-2">•</span>
                    <span>Senior management approval</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-red-600 mr-2">•</span>
                    <span>Continuous transaction monitoring</span>
                  </li>
                </>
              )}
            </ul>
          </div>
        </div>
      </div>

      {/* Customer Risk List */}
      <div className="mt-4">
        <h3 className="text-sm font-medium text-gray-800 mb-2">Customer Risk Ratings</h3>
        <div className="bg-white border border-gray-200 overflow-hidden">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-3 py-2 text-left text-xs font-medium text-gray-500 uppercase">
                  Customer ID
                </th>
                <th className="px-3 py-2 text-left text-xs font-medium text-gray-500 uppercase">
                  Name
                </th>
                <th className="px-3 py-2 text-left text-xs font-medium text-gray-500 uppercase">
                  Risk Score
                </th>
                <th className="px-3 py-2 text-left text-xs font-medium text-gray-500 uppercase">
                  Risk Level
                </th>
                <th className="px-3 py-2 text-left text-xs font-medium text-gray-500 uppercase">
                  Last Review
                </th>
                <th className="px-3 py-2 text-left text-xs font-medium text-gray-500 uppercase">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              <tr>
                <td colSpan="6" className="px-3 py-3 text-center text-gray-500 text-xs">
                  No customer risk ratings available
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default RiskScoringEngine;

