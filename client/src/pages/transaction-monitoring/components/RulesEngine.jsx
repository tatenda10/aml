import React, { useState } from 'react';

const RulesEngine = () => {
  const [rules, setRules] = useState([
    {
      id: 1,
      name: 'Large Cash Deposit',
      description: 'Cash deposits exceeding USD 10,000 in 24 hours',
      threshold: 10000,
      timeframe: '24 hours',
      status: 'active',
      priority: 'high',
      alertsGenerated: 5,
    },
    {
      id: 2,
      name: 'Rapid Withdrawal Pattern',
      description: 'Multiple withdrawals within short timeframe',
      threshold: 5,
      timeframe: '1 hour',
      status: 'active',
      priority: 'medium',
      alertsGenerated: 12,
    },
    {
      id: 3,
      name: 'Round Amount Transactions',
      description: 'Frequent transactions in round amounts',
      threshold: 10,
      timeframe: '7 days',
      status: 'active',
      priority: 'low',
      alertsGenerated: 3,
    },
  ]);

  const [showCreateForm, setShowCreateForm] = useState(false);
  const [newRule, setNewRule] = useState({
    name: '',
    description: '',
    threshold: '',
    timeframe: '',
    priority: 'medium',
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setNewRule(prev => ({ ...prev, [name]: value }));
  };

  const handleCreateRule = (e) => {
    e.preventDefault();
    const rule = {
      id: rules.length + 1,
      ...newRule,
      status: 'active',
      alertsGenerated: 0,
    };
    setRules([...rules, rule]);
    setNewRule({ name: '', description: '', threshold: '', timeframe: '', priority: 'medium' });
    setShowCreateForm(false);
  };

  const toggleRuleStatus = (id) => {
    setRules(rules.map(rule => 
      rule.id === id 
        ? { ...rule, status: rule.status === 'active' ? 'inactive' : 'active' }
        : rule
    ));
  };

  const getPriorityBadge = (priority) => {
    const styles = {
      high: 'bg-red-100 text-red-800',
      medium: 'bg-yellow-100 text-yellow-800',
      low: 'bg-green-100 text-green-800',
    };
    return (
      <span className={`px-2 py-1 rounded text-xs font-medium ${styles[priority]}`}>
        {priority.charAt(0).toUpperCase() + priority.slice(1)}
      </span>
    );
  };

  return (
    <div>
      <div className="flex justify-between items-center mb-3">
        <h2 className="text-lg font-semibold text-gray-800">Rules Engine</h2>
        <button
          onClick={() => setShowCreateForm(!showCreateForm)}
          className="px-3 py-1.5 text-xs bg-blue-600 text-white hover:bg-blue-700 transition-colors"
        >
          {showCreateForm ? 'Cancel' : 'Create New Rule'}
        </button>
      </div>

      {/* Create Rule Form */}
      {showCreateForm && (
        <div className="bg-gray-50 p-3 mb-3">
          <h3 className="text-sm font-medium text-gray-800 mb-2">Create New Rule</h3>
          <form onSubmit={handleCreateRule} className="space-y-2">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
              <div>
                <label className="block text-xs font-medium text-gray-700 mb-1">
                  Rule Name *
                </label>
                <input
                  type="text"
                  name="name"
                  value={newRule.name}
                  onChange={handleInputChange}
                  required
                  className="w-full px-2 py-1.5 text-xs border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-gray-700 mb-1">
                  Priority *
                </label>
                <select
                  name="priority"
                  value={newRule.priority}
                  onChange={handleInputChange}
                  className="w-full px-2 py-1.5 text-xs border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                >
                  <option value="low">Low</option>
                  <option value="medium">Medium</option>
                  <option value="high">High</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-medium text-gray-700 mb-1">
                  Threshold (USD) *
                </label>
                <input
                  type="number"
                  name="threshold"
                  value={newRule.threshold}
                  onChange={handleInputChange}
                  required
                  className="w-full px-2 py-1.5 text-xs border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-gray-700 mb-1">
                  Timeframe *
                </label>
                <input
                  type="text"
                  name="timeframe"
                  value={newRule.timeframe}
                  onChange={handleInputChange}
                  placeholder="e.g., 24 hours, 7 days"
                  required
                  className="w-full px-2 py-1.5 text-xs border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-medium text-gray-700 mb-1">
                Description *
              </label>
              <textarea
                name="description"
                value={newRule.description}
                onChange={handleInputChange}
                required
                rows={2}
                className="w-full px-2 py-1.5 text-xs border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>

            <div className="flex justify-end">
              <button
                type="submit"
                className="px-4 py-1.5 text-xs bg-blue-600 text-white hover:bg-blue-700 transition-colors"
              >
                Create Rule
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Rules List */}
      <div className="space-y-2">
        {rules.map((rule) => (
          <div key={rule.id} className="bg-white border border-gray-200 p-3">
            <div className="flex justify-between items-start mb-2">
              <div className="flex-1">
                <div className="flex items-center space-x-2 mb-1">
                  <h3 className="text-sm font-medium text-gray-800">{rule.name}</h3>
                  {getPriorityBadge(rule.priority)}
                  <span className={`px-1.5 py-0.5 text-xs font-medium ${
                    rule.status === 'active' 
                      ? 'bg-green-100 text-green-800' 
                      : 'bg-gray-100 text-gray-800'
                  }`}>
                    {rule.status}
                  </span>
                </div>
                <p className="text-gray-600 text-xs">{rule.description}</p>
              </div>
              <button
                onClick={() => toggleRuleStatus(rule.id)}
                className={`px-2 py-1 text-xs transition-colors ${
                  rule.status === 'active'
                    ? 'bg-red-100 text-red-800 hover:bg-red-200'
                    : 'bg-green-100 text-green-800 hover:bg-green-200'
                }`}
              >
                {rule.status === 'active' ? 'Deactivate' : 'Activate'}
              </button>
            </div>

            <div className="grid grid-cols-3 gap-2 text-xs">
              <div>
                <span className="text-gray-600">Threshold:</span>
                <span className="ml-1 font-medium text-gray-900">USD {rule.threshold}</span>
              </div>
              <div>
                <span className="text-gray-600">Timeframe:</span>
                <span className="ml-1 font-medium text-gray-900">{rule.timeframe}</span>
              </div>
              <div>
                <span className="text-gray-600">Alerts Generated:</span>
                <span className="ml-1 font-medium text-blue-600">{rule.alertsGenerated}</span>
              </div>
            </div>

            <div className="mt-2 flex space-x-1">
              <button className="px-2 py-1 bg-blue-100 text-blue-800 text-xs hover:bg-blue-200">
                Edit
              </button>
              <button className="px-2 py-1 bg-gray-100 text-gray-800 text-xs hover:bg-gray-200">
                View History
              </button>
              <button className="px-2 py-1 bg-gray-100 text-gray-800 text-xs hover:bg-gray-200">
                Test Rule
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default RulesEngine;

