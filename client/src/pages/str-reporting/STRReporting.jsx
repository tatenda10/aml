import React, { useState } from 'react';

const STRReporting = () => {
  const [strs, setStrs] = useState([
    {
      id: 'STR001',
      caseId: 'CASE001',
      customer: 'Tendai Moyo',
      customerId: 'CUST001',
      bank: 'CBZ Bank',
      createdDate: '2024-10-25',
      submittedDate: '2024-10-26',
      status: 'submitted',
      reportedBy: 'Ruvimbo Nyathi',
      amount: 15000,
    },
    {
      id: 'STR002',
      caseId: 'CASE002',
      customer: 'Nhaka Enterprises',
      customerId: 'CUST003',
      bank: 'Steward Bank',
      createdDate: '2024-10-20',
      submittedDate: null,
      status: 'draft',
      reportedBy: 'Tapiwa Mpofu',
      amount: 45000,
    },
    {
      id: 'STR003',
      caseId: 'CASE005',
      customer: 'Farai Nyamande',
      customerId: 'CUST005',
      bank: 'Stanbic Bank',
      createdDate: '2024-10-18',
      submittedDate: '2024-10-19',
      status: 'acknowledged',
      reportedBy: 'Ruvimbo Nyathi',
      amount: 25000,
    },
  ]);

  const [showNewForm, setShowNewForm] = useState(false);
  const [viewMode, setViewMode] = useState(null); // 'view' or 'edit'
  const [selectedSTR, setSelectedSTR] = useState(null);
  const [formData, setFormData] = useState({
    caseId: '',
    customerId: '',
    customerName: '',
    transactionAmount: '',
    transactionDate: '',
    suspiciousActivity: '',
    additionalInfo: '',
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (viewMode === 'edit' && selectedSTR) {
      // Update existing STR
      setStrs(strs.map(str => 
        str.id === selectedSTR.id 
          ? { ...str, customer: formData.customerName, amount: parseFloat(formData.transactionAmount) }
          : str
      ));
      alert('STR updated successfully');
    } else {
      // Create new STR
      alert('STR form saved as draft');
    }
    setShowNewForm(false);
    setViewMode(null);
    setSelectedSTR(null);
    setFormData({
      caseId: '',
      customerId: '',
      customerName: '',
      transactionAmount: '',
      transactionDate: '',
      suspiciousActivity: '',
      additionalInfo: '',
    });
  };

  const handleView = (str) => {
    setSelectedSTR(str);
    setViewMode('view');
  };

  const handleEdit = (str) => {
    setSelectedSTR(str);
    setViewMode('edit');
    setFormData({
      caseId: str.caseId,
      customerId: str.customerId,
      customerName: str.customer,
      transactionAmount: str.amount.toString(),
      transactionDate: str.createdDate,
      suspiciousActivity: 'Large cash deposit exceeding reporting threshold',
      additionalInfo: 'Customer provided vague explanation for source of funds',
    });
  };

  const handleCloseModal = () => {
    setViewMode(null);
    setSelectedSTR(null);
    setFormData({
      caseId: '',
      customerId: '',
      customerName: '',
      transactionAmount: '',
      transactionDate: '',
      suspiciousActivity: '',
      additionalInfo: '',
    });
  };

  const getStatusBadge = (status) => {
    const styles = {
      draft: 'bg-gray-100 text-gray-800',
      pending_review: 'bg-yellow-100 text-yellow-800',
      submitted: 'bg-green-100 text-green-800',
      acknowledged: 'bg-blue-100 text-blue-800',
    };
    const labels = {
      draft: 'Draft',
      pending_review: 'Pending Review',
      submitted: 'Submitted',
      acknowledged: 'Acknowledged',
    };
    return (
      <span className={`px-1.5 py-0.5 text-xs font-medium ${styles[status]}`}>
        {labels[status]}
      </span>
    );
  };

  return (
    <div className="p-3 max-w-7xl mx-auto">
      <div className="mb-4">
        <h1 className="text-xl font-bold text-gray-800 mb-1">
          Suspicious Transaction Reporting (STR)
        </h1>
        <p className="text-xs text-gray-600">
          Generate and submit required regulatory reports to RBZ Financial Intelligence Unit
        </p>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-2 mb-3">
        <div className="bg-gray-50 p-2 border border-gray-200">
          <p className="text-xs text-gray-600 mb-0.5">Draft STRs</p>
          <p className="text-lg font-bold text-gray-600">
            {strs.filter(s => s.status === 'draft').length}
          </p>
        </div>

        <div className="bg-yellow-50 p-2 border border-yellow-200">
          <p className="text-xs text-gray-600 mb-0.5">Pending Review</p>
          <p className="text-lg font-bold text-yellow-600">
            {strs.filter(s => s.status === 'pending_review').length}
          </p>
        </div>

        <div className="bg-green-50 p-2 border border-green-200">
          <p className="text-xs text-gray-600 mb-0.5">Submitted</p>
          <p className="text-lg font-bold text-green-600">
            {strs.filter(s => s.status === 'submitted').length}
          </p>
        </div>

        <div className="bg-blue-50 p-2 border border-blue-200">
          <p className="text-xs text-gray-600 mb-0.5">Total STRs</p>
          <p className="text-lg font-bold text-blue-600">{strs.length}</p>
        </div>
      </div>

      <div className="flex justify-between items-center mb-3">
        <h2 className="text-sm font-semibold text-gray-800">STR Reports</h2>
        <button
          onClick={() => setShowNewForm(!showNewForm)}
          className="px-3 py-1.5 text-xs bg-blue-600 text-white hover:bg-blue-700 transition-colors"
        >
          {showNewForm ? 'Cancel' : 'Create New STR'}
        </button>
      </div>

      {/* View Modal */}
      {viewMode === 'view' && selectedSTR && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white p-4 max-w-2xl w-full mx-4 max-h-[90vh] overflow-y-auto">
            <div className="flex justify-between items-center mb-3">
              <h3 className="text-sm font-semibold text-gray-800">View STR Report - {selectedSTR.id}</h3>
              <button onClick={handleCloseModal} className="text-gray-500 hover:text-gray-700">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>

            <div className="space-y-3">
              <div className="grid grid-cols-2 gap-2 text-xs">
                <div>
                  <label className="font-medium text-gray-600">STR ID:</label>
                  <p className="text-gray-900">{selectedSTR.id}</p>
                </div>
                <div>
                  <label className="font-medium text-gray-600">Case ID:</label>
                  <p className="text-gray-900">{selectedSTR.caseId}</p>
                </div>
                <div>
                  <label className="font-medium text-gray-600">Customer Name:</label>
                  <p className="text-gray-900">{selectedSTR.customer}</p>
                </div>
                <div>
                  <label className="font-medium text-gray-600">Customer ID:</label>
                  <p className="text-gray-900">{selectedSTR.customerId}</p>
                </div>
                <div>
                  <label className="font-medium text-gray-600">Bank:</label>
                  <p className="text-gray-900">{selectedSTR.bank}</p>
                </div>
                <div>
                  <label className="font-medium text-gray-600">Amount:</label>
                  <p className="text-gray-900 font-semibold">USD {selectedSTR.amount.toLocaleString()}</p>
                </div>
                <div>
                  <label className="font-medium text-gray-600">Created Date:</label>
                  <p className="text-gray-900">{selectedSTR.createdDate}</p>
                </div>
                <div>
                  <label className="font-medium text-gray-600">Submitted Date:</label>
                  <p className="text-gray-900">{selectedSTR.submittedDate || 'Not submitted'}</p>
                </div>
                <div>
                  <label className="font-medium text-gray-600">Status:</label>
                  <p>{getStatusBadge(selectedSTR.status)}</p>
                </div>
                <div>
                  <label className="font-medium text-gray-600">Reported By:</label>
                  <p className="text-gray-900">{selectedSTR.reportedBy}</p>
                </div>
              </div>

              <div>
                <label className="font-medium text-gray-600 text-xs">Suspicious Activity Description:</label>
                <p className="text-xs text-gray-900 mt-1 p-2 bg-gray-50 border border-gray-200">
                  Large cash deposit of USD {selectedSTR.amount.toLocaleString()} exceeding reporting threshold. 
                  Transaction occurred at {selectedSTR.bank}. Customer provided vague explanation for source of funds. 
                  Pattern suggests possible structuring or money laundering activity.
                </p>
              </div>

              <div>
                <label className="font-medium text-gray-600 text-xs">Additional Information:</label>
                <p className="text-xs text-gray-900 mt-1 p-2 bg-gray-50 border border-gray-200">
                  Customer has been flagged for enhanced due diligence. Previous transactions show similar patterns.
                  Case has been escalated to senior compliance officer for review.
                </p>
              </div>
            </div>

            <div className="flex justify-end space-x-2 mt-4">
              <button
                onClick={handleCloseModal}
                className="px-3 py-1.5 text-xs border border-gray-300 text-gray-700 hover:bg-gray-50"
              >
                Close
              </button>
              {selectedSTR.status === 'submitted' && (
                <button className="px-3 py-1.5 text-xs bg-blue-600 text-white hover:bg-blue-700">
                  Download PDF
                </button>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Edit Form Modal */}
      {viewMode === 'edit' && selectedSTR && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white p-4 max-w-2xl w-full mx-4 max-h-[90vh] overflow-y-auto">
            <div className="flex justify-between items-center mb-3">
              <h3 className="text-sm font-semibold text-gray-800">Edit STR Report - {selectedSTR.id}</h3>
              <button onClick={handleCloseModal} className="text-gray-500 hover:text-gray-700">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-2">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                <div>
                  <label className="block text-xs font-medium text-gray-700 mb-1">
                    Related Case ID
                  </label>
                  <input
                    type="text"
                    name="caseId"
                    value={formData.caseId}
                    onChange={handleInputChange}
                    className="w-full px-2 py-1.5 text-xs border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>

                <div>
                  <label className="block text-xs font-medium text-gray-700 mb-1">
                    Customer ID *
                  </label>
                  <input
                    type="text"
                    name="customerId"
                    value={formData.customerId}
                    onChange={handleInputChange}
                    required
                    className="w-full px-2 py-1.5 text-xs border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>

                <div>
                  <label className="block text-xs font-medium text-gray-700 mb-1">
                    Customer Name *
                  </label>
                  <input
                    type="text"
                    name="customerName"
                    value={formData.customerName}
                    onChange={handleInputChange}
                    required
                    className="w-full px-2 py-1.5 text-xs border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>

                <div>
                  <label className="block text-xs font-medium text-gray-700 mb-1">
                    Transaction Amount (USD) *
                  </label>
                  <input
                    type="number"
                    name="transactionAmount"
                    value={formData.transactionAmount}
                    onChange={handleInputChange}
                    required
                    className="w-full px-2 py-1.5 text-xs border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>

                <div>
                  <label className="block text-xs font-medium text-gray-700 mb-1">
                    Transaction Date *
                  </label>
                  <input
                    type="date"
                    name="transactionDate"
                    value={formData.transactionDate}
                    onChange={handleInputChange}
                    required
                    className="w-full px-2 py-1.5 text-xs border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium text-gray-700 mb-1">
                  Description of Suspicious Activity *
                </label>
                <textarea
                  name="suspiciousActivity"
                  value={formData.suspiciousActivity}
                  onChange={handleInputChange}
                  required
                  rows={3}
                  className="w-full px-2 py-1.5 text-xs border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-gray-700 mb-1">
                  Additional Information
                </label>
                <textarea
                  name="additionalInfo"
                  value={formData.additionalInfo}
                  onChange={handleInputChange}
                  rows={2}
                  className="w-full px-2 py-1.5 text-xs border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>

              <div className="flex justify-end space-x-2 mt-3">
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
                  Update STR
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* STR Form */}
      {showNewForm && (
        <div className="bg-white shadow-md p-3 mb-3">
          <h3 className="text-sm font-medium text-gray-800 mb-2">New Suspicious Transaction Report</h3>
          
          <form onSubmit={handleSubmit} className="space-y-2">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
              <div>
                <label className="block text-xs font-medium text-gray-700 mb-1">
                  Related Case ID
                </label>
                <input
                  type="text"
                  name="caseId"
                  value={formData.caseId}
                  onChange={handleInputChange}
                  placeholder="CASE001"
                  className="w-full px-2 py-1.5 text-xs border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-gray-700 mb-1">
                  Customer ID *
                </label>
                <input
                  type="text"
                  name="customerId"
                  value={formData.customerId}
                  onChange={handleInputChange}
                  required
                  className="w-full px-2 py-1.5 text-xs border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-gray-700 mb-1">
                  Customer Name *
                </label>
                <input
                  type="text"
                  name="customerName"
                  value={formData.customerName}
                  onChange={handleInputChange}
                  required
                  className="w-full px-2 py-1.5 text-xs border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-gray-700 mb-1">
                  Transaction Amount (USD) *
                </label>
                <input
                  type="number"
                  name="transactionAmount"
                  value={formData.transactionAmount}
                  onChange={handleInputChange}
                  required
                  className="w-full px-2 py-1.5 text-xs border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-gray-700 mb-1">
                  Transaction Date *
                </label>
                <input
                  type="date"
                  name="transactionDate"
                  value={formData.transactionDate}
                  onChange={handleInputChange}
                  required
                  className="w-full px-2 py-1.5 text-xs border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-medium text-gray-700 mb-1">
                Description of Suspicious Activity *
              </label>
              <textarea
                name="suspiciousActivity"
                value={formData.suspiciousActivity}
                onChange={handleInputChange}
                required
                rows={3}
                placeholder="Describe the suspicious activity in detail..."
                className="w-full px-2 py-1.5 text-xs border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-gray-700 mb-1">
                Additional Information
              </label>
              <textarea
                name="additionalInfo"
                value={formData.additionalInfo}
                onChange={handleInputChange}
                rows={2}
                placeholder="Any other relevant information..."
                className="w-full px-2 py-1.5 text-xs border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>

            <div className="flex justify-end space-x-2">
              <button
                type="button"
                onClick={() => setShowNewForm(false)}
                className="px-3 py-1.5 text-xs border border-gray-300 text-gray-700 hover:bg-gray-50 transition-colors"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-3 py-1.5 text-xs bg-gray-600 text-white hover:bg-gray-700 transition-colors"
              >
                Save as Draft
              </button>
              <button
                type="button"
                className="px-3 py-1.5 text-xs bg-blue-600 text-white hover:bg-blue-700 transition-colors"
              >
                Submit to RBZ FIU
              </button>
            </div>
          </form>
        </div>
      )}

      {/* STR List */}
      <div className="bg-white shadow-md overflow-hidden">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-3 py-2 text-left text-xs font-medium text-gray-500 uppercase">
                STR ID
              </th>
              <th className="px-3 py-2 text-left text-xs font-medium text-gray-500 uppercase">
                Customer
              </th>
              <th className="px-3 py-2 text-left text-xs font-medium text-gray-500 uppercase">
                Bank
              </th>
              <th className="px-3 py-2 text-left text-xs font-medium text-gray-500 uppercase">
                Amount
              </th>
              <th className="px-3 py-2 text-left text-xs font-medium text-gray-500 uppercase">
                Created Date
              </th>
              <th className="px-3 py-2 text-left text-xs font-medium text-gray-500 uppercase">
                Status
              </th>
              <th className="px-3 py-2 text-left text-xs font-medium text-gray-500 uppercase">
                Reported By
              </th>
              <th className="px-3 py-2 text-left text-xs font-medium text-gray-500 uppercase">
                Actions
              </th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {strs.map((str) => (
              <tr key={str.id} className="hover:bg-gray-50">
                <td className="px-3 py-2 whitespace-nowrap text-xs font-medium text-gray-900">
                  {str.id}
                </td>
                <td className="px-3 py-2 whitespace-nowrap text-xs text-gray-900">
                  <div>
                    <div className="font-medium">{str.customer}</div>
                    <div className="text-xs text-gray-500">{str.customerId}</div>
                  </div>
                </td>
                <td className="px-3 py-2 whitespace-nowrap text-xs text-gray-900">
                  {str.bank}
                </td>
                <td className="px-3 py-2 whitespace-nowrap text-xs text-gray-900">
                  USD {str.amount.toLocaleString()}
                </td>
                <td className="px-3 py-2 whitespace-nowrap text-xs text-gray-600">
                  {str.createdDate}
                </td>
                <td className="px-3 py-2 whitespace-nowrap text-xs">
                  {getStatusBadge(str.status)}
                </td>
                <td className="px-3 py-2 whitespace-nowrap text-xs text-gray-600">
                  {str.reportedBy}
                </td>
                <td className="px-3 py-2 whitespace-nowrap text-xs space-x-1">
                  <button 
                    onClick={() => handleView(str)}
                    className="text-blue-600 hover:text-blue-800 font-medium"
                  >
                    View
                  </button>
                  {str.status === 'draft' && (
                    <>
                      <button 
                        onClick={() => handleEdit(str)}
                        className="text-green-600 hover:text-green-800 font-medium"
                      >
                        Edit
                      </button>
                      <button className="text-purple-600 hover:text-purple-800 font-medium">
                        Submit
                      </button>
                    </>
                  )}
                  {str.status === 'submitted' && (
                    <button className="text-gray-600 hover:text-gray-800 font-medium">
                      Download
                    </button>
                  )}
                  {str.status === 'acknowledged' && (
                    <button className="text-gray-600 hover:text-gray-800 font-medium">
                      Download
                    </button>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default STRReporting;

