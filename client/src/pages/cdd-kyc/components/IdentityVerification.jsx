import React, { useState } from 'react';

const IdentityVerification = () => {
  const [verificationData, setVerificationData] = useState({
    customerId: '',
    verificationType: 'id_number',
    verificationValue: '',
  });

  const [verificationResult, setVerificationResult] = useState(null);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setVerificationData(prev => ({ ...prev, [name]: value }));
  };

  const handleVerification = (e) => {
    e.preventDefault();
    // TODO: Implement API call to verification service
    setVerificationResult({
      status: 'verified',
      message: 'Identity verified successfully',
      matchScore: 95,
      details: {
        name: 'John Doe',
        idNumber: verificationData.verificationValue,
        isValid: true,
        issueDate: '2020-01-15',
        expiryDate: '2030-01-15',
      }
    });
  };

  return (
    <div>
      <h2 className="text-lg font-semibold text-gray-800 mb-3">Identity Verification</h2>
      
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-3">
        {/* Verification Form */}
        <div className="bg-gray-50 p-3">
          <h3 className="text-sm font-medium text-gray-800 mb-2">Verify Customer Identity</h3>
          
          <form onSubmit={handleVerification} className="space-y-2">
            <div>
              <label className="block text-xs font-medium text-gray-700 mb-1">
                Customer ID
              </label>
              <input
                type="text"
                name="customerId"
                value={verificationData.customerId}
                onChange={handleInputChange}
                placeholder="Enter customer ID"
                className="w-full px-2 py-1.5 text-xs border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-gray-700 mb-1">
                Verification Type
              </label>
              <select
                name="verificationType"
                value={verificationData.verificationType}
                onChange={handleInputChange}
                className="w-full px-2 py-1.5 text-xs border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                <option value="id_number">ID Number</option>
                <option value="passport">Passport</option>
                <option value="drivers_license">Driver's License</option>
                <option value="biometric">Biometric</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-medium text-gray-700 mb-1">
                Verification Value
              </label>
              <input
                type="text"
                name="verificationValue"
                value={verificationData.verificationValue}
                onChange={handleInputChange}
                placeholder="Enter ID number, passport, etc."
                className="w-full px-2 py-1.5 text-xs border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>

            <button
              type="submit"
              className="w-full px-4 py-1.5 text-xs bg-blue-600 text-white hover:bg-blue-700 transition-colors"
            >
              Verify Identity
            </button>
          </form>
        </div>

        {/* Verification Result */}
        <div className="bg-gray-50 p-3">
          <h3 className="text-sm font-medium text-gray-800 mb-2">Verification Result</h3>
          
          {verificationResult ? (
            <div className="space-y-2">
              <div className={`p-2 ${
                verificationResult.status === 'verified' 
                  ? 'bg-green-100 border border-green-300' 
                  : 'bg-red-100 border border-red-300'
              }`}>
                <div className="flex items-center">
                  <svg
                    className={`w-4 h-4 mr-1 ${
                      verificationResult.status === 'verified' ? 'text-green-600' : 'text-red-600'
                    }`}
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    {verificationResult.status === 'verified' ? (
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                    ) : (
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2m7-2a9 9 0 11-18 0 9 9 0 0118 0z" />
                    )}
                  </svg>
                  <span className={`text-xs font-medium ${
                    verificationResult.status === 'verified' ? 'text-green-800' : 'text-red-800'
                  }`}>
                    {verificationResult.message}
                  </span>
                </div>
              </div>

              <div className="space-y-1">
                <div className="flex justify-between text-xs">
                  <span className="text-gray-600">Match Score:</span>
                  <span className="font-medium">{verificationResult.matchScore}%</span>
                </div>
                <div className="flex justify-between text-xs">
                  <span className="text-gray-600">Name:</span>
                  <span className="font-medium">{verificationResult.details.name}</span>
                </div>
                <div className="flex justify-between text-xs">
                  <span className="text-gray-600">ID Number:</span>
                  <span className="font-medium">{verificationResult.details.idNumber}</span>
                </div>
                <div className="flex justify-between text-xs">
                  <span className="text-gray-600">Issue Date:</span>
                  <span className="font-medium">{verificationResult.details.issueDate}</span>
                </div>
                <div className="flex justify-between text-xs">
                  <span className="text-gray-600">Expiry Date:</span>
                  <span className="font-medium">{verificationResult.details.expiryDate}</span>
                </div>
              </div>
            </div>
          ) : (
            <div className="text-center text-gray-500 text-xs py-8">
              No verification performed yet
            </div>
          )}
        </div>
      </div>

      {/* Recent Verifications */}
      <div className="mt-4">
        <h3 className="text-sm font-medium text-gray-800 mb-2">Recent Verifications</h3>
        <div className="bg-white border border-gray-200 overflow-hidden">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-3 py-2 text-left text-xs font-medium text-gray-500 uppercase">
                  Customer ID
                </th>
                <th className="px-3 py-2 text-left text-xs font-medium text-gray-500 uppercase">
                  Type
                </th>
                <th className="px-3 py-2 text-left text-xs font-medium text-gray-500 uppercase">
                  Status
                </th>
                <th className="px-3 py-2 text-left text-xs font-medium text-gray-500 uppercase">
                  Date
                </th>
                <th className="px-3 py-2 text-left text-xs font-medium text-gray-500 uppercase">
                  Match Score
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              <tr>
                <td colSpan="5" className="px-3 py-3 text-center text-gray-500 text-xs">
                  No verification records found
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default IdentityVerification;

