import React, { useState } from 'react';

const ScenarioBuilder = () => {
  const [scenarios, setScenarios] = useState([
    {
      id: 1,
      name: 'Structuring Detection',
      description: 'Multiple transactions just below reporting threshold',
      conditions: [
        { field: 'amount', operator: '<', value: 10000 },
        { field: 'count', operator: '>', value: 3 },
        { field: 'timeframe', operator: '=', value: '24 hours' },
      ],
      logic: 'AND',
      status: 'active',
      matchCount: 8,
    },
  ]);

  const [showBuilder, setShowBuilder] = useState(false);
  const [newScenario, setNewScenario] = useState({
    name: '',
    description: '',
    logic: 'AND',
    conditions: [{ field: '', operator: '', value: '' }],
  });

  const fieldOptions = [
    'amount', 'count', 'timeframe', 'account_type', 'customer_type', 
    'transaction_type', 'country', 'currency'
  ];

  const operatorOptions = ['=', '!=', '>', '<', '>=', '<=', 'contains', 'not contains'];

  const handleAddCondition = () => {
    setNewScenario({
      ...newScenario,
      conditions: [...newScenario.conditions, { field: '', operator: '', value: '' }]
    });
  };

  const handleRemoveCondition = (index) => {
    setNewScenario({
      ...newScenario,
      conditions: newScenario.conditions.filter((_, i) => i !== index)
    });
  };

  const handleConditionChange = (index, field, value) => {
    const updatedConditions = [...newScenario.conditions];
    updatedConditions[index][field] = value;
    setNewScenario({ ...newScenario, conditions: updatedConditions });
  };

  const handleCreateScenario = (e) => {
    e.preventDefault();
    const scenario = {
      id: scenarios.length + 1,
      ...newScenario,
      status: 'active',
      matchCount: 0,
    };
    setScenarios([...scenarios, scenario]);
    setNewScenario({
      name: '',
      description: '',
      logic: 'AND',
      conditions: [{ field: '', operator: '', value: '' }],
    });
    setShowBuilder(false);
  };

  return (
    <div>
      <div className="flex justify-between items-center mb-3">
        <h2 className="text-lg font-semibold text-gray-800">Scenario Builder</h2>
        <button
          onClick={() => setShowBuilder(!showBuilder)}
          className="px-3 py-1.5 text-xs bg-blue-600 text-white hover:bg-blue-700 transition-colors"
        >
          {showBuilder ? 'Cancel' : 'Build New Scenario'}
        </button>
      </div>

      {/* Scenario Builder Form */}
      {showBuilder && (
        <div className="bg-gray-50 p-3 mb-3">
          <h3 className="text-sm font-medium text-gray-800 mb-2">Build Custom Scenario</h3>
          <form onSubmit={handleCreateScenario} className="space-y-3">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
              <div>
                <label className="block text-xs font-medium text-gray-700 mb-1">
                  Scenario Name *
                </label>
                <input
                  type="text"
                  value={newScenario.name}
                  onChange={(e) => setNewScenario({ ...newScenario, name: e.target.value })}
                  required
                  className="w-full px-2 py-1.5 text-xs border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-gray-700 mb-1">
                  Logic Operator
                </label>
                <select
                  value={newScenario.logic}
                  onChange={(e) => setNewScenario({ ...newScenario, logic: e.target.value })}
                  className="w-full px-2 py-1.5 text-xs border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                >
                  <option value="AND">AND (All conditions must match)</option>
                  <option value="OR">OR (Any condition can match)</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-xs font-medium text-gray-700 mb-1">
                Description *
              </label>
              <textarea
                value={newScenario.description}
                onChange={(e) => setNewScenario({ ...newScenario, description: e.target.value })}
                required
                rows={2}
                className="w-full px-2 py-1.5 text-xs border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>

            {/* Conditions */}
            <div>
              <div className="flex justify-between items-center mb-2">
                <label className="block text-xs font-medium text-gray-700">
                  Conditions
                </label>
                <button
                  type="button"
                  onClick={handleAddCondition}
                  className="px-2 py-1 bg-green-600 text-white text-xs hover:bg-green-700"
                >
                  Add Condition
                </button>
              </div>

              <div className="space-y-2">
                {newScenario.conditions.map((condition, index) => (
                  <div key={index} className="bg-white p-2 border border-gray-200">
                    <div className="grid grid-cols-1 md:grid-cols-4 gap-2">
                      <div>
                        <select
                          value={condition.field}
                          onChange={(e) => handleConditionChange(index, 'field', e.target.value)}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm"
                          required
                        >
                          <option value="">Select field</option>
                          {fieldOptions.map(field => (
                            <option key={field} value={field}>{field}</option>
                          ))}
                        </select>
                      </div>

                      <div>
                        <select
                          value={condition.operator}
                          onChange={(e) => handleConditionChange(index, 'operator', e.target.value)}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm"
                          required
                        >
                          <option value="">Operator</option>
                          {operatorOptions.map(op => (
                            <option key={op} value={op}>{op}</option>
                          ))}
                        </select>
                      </div>

                      <div>
                        <input
                          type="text"
                          value={condition.value}
                          onChange={(e) => handleConditionChange(index, 'value', e.target.value)}
                          placeholder="Value"
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm"
                          required
                        />
                      </div>

                      <div>
                        {newScenario.conditions.length > 1 && (
                          <button
                            type="button"
                            onClick={() => handleRemoveCondition(index)}
                            className="w-full px-3 py-2 bg-red-100 text-red-800 text-sm rounded hover:bg-red-200"
                          >
                            Remove
                          </button>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex justify-end">
              <button
                type="submit"
                className="px-4 py-1.5 text-xs bg-blue-600 text-white hover:bg-blue-700 transition-colors"
              >
                Create Scenario
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Scenarios List */}
      <div className="space-y-2">
        {scenarios.map((scenario) => (
          <div key={scenario.id} className="bg-white border border-gray-200 p-3">
            <div className="flex justify-between items-start mb-2">
              <div>
                <div className="flex items-center space-x-2 mb-1">
                  <h3 className="text-sm font-medium text-gray-800">{scenario.name}</h3>
                  <span className={`px-1.5 py-0.5 text-xs font-medium ${
                    scenario.status === 'active' 
                      ? 'bg-green-100 text-green-800' 
                      : 'bg-gray-100 text-gray-800'
                  }`}>
                    {scenario.status}
                  </span>
                  <span className="px-1.5 py-0.5 bg-blue-100 text-blue-800 text-xs font-medium">
                    {scenario.logic}
                  </span>
                </div>
                <p className="text-gray-600 text-xs">{scenario.description}</p>
              </div>
              <span className="text-xs text-gray-600">
                Matches: <span className="font-medium text-blue-600">{scenario.matchCount}</span>
              </span>
            </div>

            <div className="bg-gray-50 p-2">
              <p className="text-xs font-medium text-gray-700 mb-1">CONDITIONS:</p>
              <div className="space-y-1">
                {scenario.conditions.map((condition, index) => (
                  <div key={index} className="flex items-center space-x-1 text-xs">
                    {index > 0 && (
                      <span className="px-1.5 py-0.5 bg-blue-100 text-blue-800 text-xs font-medium">
                        {scenario.logic}
                      </span>
                    )}
                    <code className="px-1.5 py-0.5 bg-white border border-gray-200 text-xs">
                      {condition.field} {condition.operator} {condition.value}
                    </code>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-2 flex space-x-1">
              <button className="px-2 py-1 bg-blue-100 text-blue-800 text-xs hover:bg-blue-200">
                Edit
              </button>
              <button className="px-2 py-1 bg-gray-100 text-gray-800 text-xs hover:bg-gray-200">
                Test Scenario
              </button>
              <button className="px-2 py-1 bg-gray-100 text-gray-800 text-xs hover:bg-gray-200">
                View Matches
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ScenarioBuilder;

