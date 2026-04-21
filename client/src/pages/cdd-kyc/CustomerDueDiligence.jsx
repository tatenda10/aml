import React, { useState } from 'react';
import CustomerOnboarding from './components/CustomerOnboarding';
import IdentityVerification from './components/IdentityVerification';
import RiskScoringEngine from './components/RiskScoringEngine';
import SanctionsPEPScreening from './components/SanctionsPEPScreening';
import OngoingKYCReview from './components/OngoingKYCReview';

const CustomerDueDiligence = () => {
  const [activeTab, setActiveTab] = useState('onboarding');

  const tabs = [
    { id: 'onboarding', label: 'Customer Onboarding', component: CustomerOnboarding },
    { id: 'verification', label: 'Identity Verification', component: IdentityVerification },
    { id: 'risk-scoring', label: 'Risk Scoring', component: RiskScoringEngine },
    { id: 'screening', label: 'Sanctions & PEP', component: SanctionsPEPScreening },
    { id: 'ongoing-review', label: 'Ongoing KYC Review', component: OngoingKYCReview },
  ];

  const ActiveComponent = tabs.find(tab => tab.id === activeTab)?.component;

  return (
    <div className="p-3 max-w-7xl mx-auto">
      <div className="mb-4">
        <h1 className="text-xl font-bold text-gray-800 mb-1">
          Customer Due Diligence (KYC)
        </h1>
        <p className="text-xs text-gray-600">
          Verify customer identity, assess risk, and ensure compliance with AML regulations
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

export default CustomerDueDiligence;

