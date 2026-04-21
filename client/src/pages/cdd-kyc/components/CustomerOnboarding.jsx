import React, { useState } from 'react';

const CustomerOnboarding = () => {
  const [formData, setFormData] = useState({
    customerType: 'individual',
    fullName: '',
    idNumber: '',
    dateOfBirth: '',
    nationality: '',
    address: '',
    phoneNumber: '',
    email: '',
    occupation: '',
    sourceOfFunds: '',
    idDocument: null,
    proofOfAddress: null,
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleFileChange = (e) => {
    const { name, files } = e.target;
    setFormData(prev => ({ ...prev, [name]: files[0] }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Customer onboarding data:', formData);
    // TODO: Implement API call to save customer data
    alert('Customer onboarding submitted successfully!');
  };

  return (
    <div>
      <h2 className="text-lg font-semibold text-gray-800 mb-3">Customer Onboarding</h2>
      
      <form onSubmit={handleSubmit} className="space-y-3">
        {/* Customer Type */}
        <div>
          <label className="block text-xs font-medium text-gray-700 mb-1">
            Customer Type
          </label>
          <div className="flex space-x-4">
            <label className="flex items-center">
              <input
                type="radio"
                name="customerType"
                value="individual"
                checked={formData.customerType === 'individual'}
                onChange={handleInputChange}
                className="mr-2"
              />
              Individual
            </label>
            <label className="flex items-center">
              <input
                type="radio"
                name="customerType"
                value="corporate"
                checked={formData.customerType === 'corporate'}
                onChange={handleInputChange}
                className="mr-2"
              />
              Corporate
            </label>
          </div>
        </div>

        {/* Personal Information */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          <div>
            <label className="block text-xs font-medium text-gray-700 mb-1">
              Full Name *
            </label>
            <input
              type="text"
              name="fullName"
              value={formData.fullName}
              onChange={handleInputChange}
              required
              className="w-full px-2 py-1.5 text-xs border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>

          <div>
            <label className="block text-xs font-medium text-gray-700 mb-1">
              ID Number *
            </label>
            <input
              type="text"
              name="idNumber"
              value={formData.idNumber}
              onChange={handleInputChange}
              required
              className="w-full px-2 py-1.5 text-xs border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>

          <div>
            <label className="block text-xs font-medium text-gray-700 mb-1">
              Date of Birth *
            </label>
            <input
              type="date"
              name="dateOfBirth"
              value={formData.dateOfBirth}
              onChange={handleInputChange}
              required
              className="w-full px-2 py-1.5 text-xs border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>

          <div>
            <label className="block text-xs font-medium text-gray-700 mb-1">
              Nationality *
            </label>
            <input
              type="text"
              name="nationality"
              value={formData.nationality}
              onChange={handleInputChange}
              required
              className="w-full px-2 py-1.5 text-xs border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>

          <div>
            <label className="block text-xs font-medium text-gray-700 mb-1">
              Phone Number *
            </label>
            <input
              type="tel"
              name="phoneNumber"
              value={formData.phoneNumber}
              onChange={handleInputChange}
              required
              className="w-full px-2 py-1.5 text-xs border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>

          <div>
            <label className="block text-xs font-medium text-gray-700 mb-1">
              Email *
            </label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleInputChange}
              required
              className="w-full px-2 py-1.5 text-xs border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>

          <div>
            <label className="block text-xs font-medium text-gray-700 mb-1">
              Occupation *
            </label>
            <input
              type="text"
              name="occupation"
              value={formData.occupation}
              onChange={handleInputChange}
              required
              className="w-full px-2 py-1.5 text-xs border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>

          <div>
            <label className="block text-xs font-medium text-gray-700 mb-1">
              Source of Funds *
            </label>
            <select
              name="sourceOfFunds"
              value={formData.sourceOfFunds}
              onChange={handleInputChange}
              required
              className="w-full px-2 py-1.5 text-xs border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              <option value="">Select source</option>
              <option value="employment">Employment Income</option>
              <option value="business">Business Income</option>
              <option value="inheritance">Inheritance</option>
              <option value="investments">Investments</option>
              <option value="savings">Savings</option>
              <option value="other">Other</option>
            </select>
          </div>
        </div>

        <div>
          <label className="block text-xs font-medium text-gray-700 mb-1">
            Address *
          </label>
          <textarea
            name="address"
            value={formData.address}
            onChange={handleInputChange}
            required
            rows={2}
            className="w-full px-2 py-1.5 text-xs border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
        </div>

        {/* Document Upload */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          <div>
            <label className="block text-xs font-medium text-gray-700 mb-1">
              ID Document *
            </label>
            <input
              type="file"
              name="idDocument"
              onChange={handleFileChange}
              accept=".pdf,.jpg,.jpeg,.png"
              className="w-full px-2 py-1.5 text-xs border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
            <p className="text-xs text-gray-500 mt-0.5">Upload passport, ID card, or driver's license</p>
          </div>

          <div>
            <label className="block text-xs font-medium text-gray-700 mb-1">
              Proof of Address *
            </label>
            <input
              type="file"
              name="proofOfAddress"
              onChange={handleFileChange}
              accept=".pdf,.jpg,.jpeg,.png"
              className="w-full px-2 py-1.5 text-xs border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
            <p className="text-xs text-gray-500 mt-0.5">Upload utility bill or bank statement</p>
          </div>
        </div>

        <div className="flex justify-end space-x-2">
          <button
            type="button"
            className="px-4 py-1.5 text-xs border border-gray-300 text-gray-700 hover:bg-gray-50 transition-colors"
          >
            Cancel
          </button>
          <button
            type="submit"
            className="px-4 py-1.5 text-xs bg-blue-600 text-white hover:bg-blue-700 transition-colors"
          >
            Submit for Verification
          </button>
        </div>
      </form>
    </div>
  );
};

export default CustomerOnboarding;

