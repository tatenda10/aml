import React, { useState } from 'react';

const UsersRoles = () => {
  const [activeTab, setActiveTab] = useState('users');
  const [showNewUserForm, setShowNewUserForm] = useState(false);
  const [showNewRoleForm, setShowNewRoleForm] = useState(false);

  const users = [
    { id: 1, name: 'Ruvimbo Nyathi', email: 'ruvimbo.nyathi@rbz.co.zw', role: 'Senior Analyst', department: 'AML Compliance', status: 'active', lastLogin: '2024-10-27 14:30' },
    { id: 2, name: 'Tapiwa Mpofu', email: 'tapiwa.mpofu@rbz.co.zw', role: 'Analyst', department: 'AML Compliance', status: 'active', lastLogin: '2024-10-27 12:15' },
    { id: 3, name: 'Tendai Chikwanha', email: 'tendai.chikwanha@rbz.co.zw', role: 'Analyst', department: 'AML Compliance', status: 'active', lastLogin: '2024-10-27 10:45' },
    { id: 4, name: 'Chipo Mutasa', email: 'chipo.mutasa@rbz.co.zw', role: 'Compliance Officer', department: 'Compliance', status: 'active', lastLogin: '2024-10-27 09:30' },
    { id: 5, name: 'Farai Mandaza', email: 'farai.mandaza@rbz.co.zw', role: 'Administrator', department: 'IT', status: 'active', lastLogin: '2024-10-27 08:00' },
    { id: 6, name: 'Ngoni Sibanda', email: 'ngoni.sibanda@rbz.co.zw', role: 'Viewer', department: 'Operations', status: 'inactive', lastLogin: '2024-10-20 16:45' },
  ];

  const roles = [
    { 
      id: 1, 
      name: 'Administrator', 
      description: 'Full system access including user management', 
      users: 1, 
      permissions: ['All Modules', 'User Management', 'System Settings', 'Report Export']
    },
    { 
      id: 2, 
      name: 'Senior Analyst', 
      description: 'Can manage cases, create STRs, and approve decisions', 
      users: 1, 
      permissions: ['View Alerts', 'Manage Cases', 'Create STRs', 'Risk Assessment', 'Approve Actions']
    },
    { 
      id: 3, 
      name: 'Analyst', 
      description: 'Can investigate alerts and create cases', 
      users: 2, 
      permissions: ['View Alerts', 'Create Cases', 'Add Notes', 'View Reports']
    },
    { 
      id: 4, 
      name: 'Compliance Officer', 
      description: 'Review compliance metrics and reports', 
      users: 1, 
      permissions: ['View Dashboards', 'View Reports', 'Export Reports', 'View Cases']
    },
    { 
      id: 5, 
      name: 'Viewer', 
      description: 'Read-only access to dashboards and reports', 
      users: 1, 
      permissions: ['View Dashboards', 'View Reports']
    },
  ];

  const getStatusBadge = (status) => {
    const styles = {
      active: 'bg-green-100 text-green-800',
      inactive: 'bg-gray-100 text-gray-800',
      suspended: 'bg-red-100 text-red-800',
    };
    return (
      <span className={`px-1.5 py-0.5 text-xs font-medium ${styles[status]}`}>
        {status.toUpperCase()}
      </span>
    );
  };

  return (
    <div className="p-3 max-w-7xl mx-auto">
      <div className="mb-4">
        <h1 className="text-xl font-bold text-gray-800 mb-1">
          Users & Roles Management
        </h1>
        <p className="text-xs text-gray-600">
          Manage user accounts, roles, and permissions for RBZ AML system
        </p>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-2 mb-3">
        <div className="bg-green-50 p-2 border border-green-200">
          <p className="text-xs text-gray-600 mb-0.5">Active Users</p>
          <p className="text-lg font-bold text-green-600">
            {users.filter(u => u.status === 'active').length}
          </p>
        </div>

        <div className="bg-gray-50 p-2 border border-gray-200">
          <p className="text-xs text-gray-600 mb-0.5">Inactive Users</p>
          <p className="text-lg font-bold text-gray-600">
            {users.filter(u => u.status === 'inactive').length}
          </p>
        </div>

        <div className="bg-blue-50 p-2 border border-blue-200">
          <p className="text-xs text-gray-600 mb-0.5">Total Roles</p>
          <p className="text-lg font-bold text-blue-600">
            {roles.length}
          </p>
        </div>

        <div className="bg-purple-50 p-2 border border-purple-200">
          <p className="text-xs text-gray-600 mb-0.5">Total Users</p>
          <p className="text-lg font-bold text-purple-600">
            {users.length}
          </p>
        </div>
      </div>

      {/* Tab Navigation */}
      <div className="bg-white border border-gray-200 mb-3">
        <div className="border-b border-gray-200">
          <nav className="flex -mb-px">
            <button
              onClick={() => setActiveTab('users')}
              className={`py-2 px-4 text-xs font-medium border-b-2 transition-colors ${
                activeTab === 'users'
                  ? 'border-blue-600 text-blue-600'
                  : 'border-transparent text-gray-600 hover:text-gray-800 hover:border-gray-300'
              }`}
            >
              Users
            </button>
            <button
              onClick={() => setActiveTab('roles')}
              className={`py-2 px-4 text-xs font-medium border-b-2 transition-colors ${
                activeTab === 'roles'
                  ? 'border-blue-600 text-blue-600'
                  : 'border-transparent text-gray-600 hover:text-gray-800 hover:border-gray-300'
              }`}
            >
              Roles & Permissions
            </button>
          </nav>
        </div>

        <div className="p-3">
          {activeTab === 'users' && (
            <div>
              <div className="flex justify-between items-center mb-2">
                <h2 className="text-sm font-semibold text-gray-800">User Management</h2>
                <button
                  onClick={() => setShowNewUserForm(!showNewUserForm)}
                  className="px-3 py-1.5 text-xs bg-blue-600 text-white hover:bg-blue-700 transition-colors"
                >
                  {showNewUserForm ? 'Cancel' : 'Add New User'}
                </button>
              </div>

              {showNewUserForm && (
                <div className="bg-gray-50 p-3 border border-gray-200 mb-3">
                  <h3 className="text-sm font-medium text-gray-800 mb-2">Create New User</h3>
                  <form className="space-y-2">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                      <div>
                        <label className="block text-xs font-medium text-gray-700 mb-1">Full Name *</label>
                        <input type="text" className="w-full px-2 py-1.5 text-xs border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-transparent" />
                      </div>
                      <div>
                        <label className="block text-xs font-medium text-gray-700 mb-1">Email *</label>
                        <input type="email" className="w-full px-2 py-1.5 text-xs border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-transparent" />
                      </div>
                      <div>
                        <label className="block text-xs font-medium text-gray-700 mb-1">Role *</label>
                        <select className="w-full px-2 py-1.5 text-xs border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-transparent">
                          <option value="">Select role</option>
                          <option value="admin">Administrator</option>
                          <option value="senior">Senior Analyst</option>
                          <option value="analyst">Analyst</option>
                          <option value="officer">Compliance Officer</option>
                          <option value="viewer">Viewer</option>
                        </select>
                      </div>
                      <div>
                        <label className="block text-xs font-medium text-gray-700 mb-1">Department *</label>
                        <select className="w-full px-2 py-1.5 text-xs border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-transparent">
                          <option value="">Select department</option>
                          <option value="aml">AML Compliance</option>
                          <option value="compliance">Compliance</option>
                          <option value="it">IT</option>
                          <option value="operations">Operations</option>
                        </select>
                      </div>
                    </div>
                    <div className="flex justify-end space-x-2">
                      <button type="button" onClick={() => setShowNewUserForm(false)} className="px-3 py-1.5 text-xs border border-gray-300 text-gray-700 hover:bg-gray-50">
                        Cancel
                      </button>
                      <button type="submit" className="px-3 py-1.5 text-xs bg-blue-600 text-white hover:bg-blue-700">
                        Create User
                      </button>
                    </div>
                  </form>
                </div>
              )}

              {/* Users Table */}
              <div className="overflow-x-auto">
                <table className="min-w-full divide-y divide-gray-200">
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="px-3 py-2 text-left text-xs font-medium text-gray-500 uppercase">Name</th>
                      <th className="px-3 py-2 text-left text-xs font-medium text-gray-500 uppercase">Email</th>
                      <th className="px-3 py-2 text-left text-xs font-medium text-gray-500 uppercase">Role</th>
                      <th className="px-3 py-2 text-left text-xs font-medium text-gray-500 uppercase">Department</th>
                      <th className="px-3 py-2 text-left text-xs font-medium text-gray-500 uppercase">Status</th>
                      <th className="px-3 py-2 text-left text-xs font-medium text-gray-500 uppercase">Last Login</th>
                      <th className="px-3 py-2 text-left text-xs font-medium text-gray-500 uppercase">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="bg-white divide-y divide-gray-200">
                    {users.map((user) => (
                      <tr key={user.id} className="hover:bg-gray-50">
                        <td className="px-3 py-2 whitespace-nowrap text-xs font-medium text-gray-900">{user.name}</td>
                        <td className="px-3 py-2 whitespace-nowrap text-xs text-gray-600">{user.email}</td>
                        <td className="px-3 py-2 whitespace-nowrap text-xs text-gray-600">{user.role}</td>
                        <td className="px-3 py-2 whitespace-nowrap text-xs text-gray-600">{user.department}</td>
                        <td className="px-3 py-2 whitespace-nowrap text-xs">{getStatusBadge(user.status)}</td>
                        <td className="px-3 py-2 whitespace-nowrap text-xs text-gray-600">{user.lastLogin}</td>
                        <td className="px-3 py-2 whitespace-nowrap text-xs space-x-1">
                          <button className="text-blue-600 hover:text-blue-800 font-medium">Edit</button>
                          <button className="text-red-600 hover:text-red-800 font-medium">Suspend</button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {activeTab === 'roles' && (
            <div>
              <div className="flex justify-between items-center mb-2">
                <h2 className="text-sm font-semibold text-gray-800">Roles & Permissions</h2>
                <button
                  onClick={() => setShowNewRoleForm(!showNewRoleForm)}
                  className="px-3 py-1.5 text-xs bg-blue-600 text-white hover:bg-blue-700 transition-colors"
                >
                  {showNewRoleForm ? 'Cancel' : 'Create New Role'}
                </button>
              </div>

              {showNewRoleForm && (
                <div className="bg-gray-50 p-3 border border-gray-200 mb-3">
                  <h3 className="text-sm font-medium text-gray-800 mb-2">Create New Role</h3>
                  <form className="space-y-2">
                    <div>
                      <label className="block text-xs font-medium text-gray-700 mb-1">Role Name *</label>
                      <input type="text" placeholder="e.g., Regional Manager" className="w-full px-2 py-1.5 text-xs border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-transparent" />
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-gray-700 mb-1">Description *</label>
                      <textarea rows={2} className="w-full px-2 py-1.5 text-xs border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-transparent"></textarea>
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-gray-700 mb-2">Permissions</label>
                      <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
                        {['View Alerts', 'Manage Cases', 'Create STRs', 'Risk Assessment', 'User Management', 'View Reports', 'Export Reports', 'System Settings'].map((perm, idx) => (
                          <label key={idx} className="flex items-center text-xs">
                            <input type="checkbox" className="mr-2" />
                            <span className="text-gray-700">{perm}</span>
                          </label>
                        ))}
                      </div>
                    </div>
                    <div className="flex justify-end space-x-2">
                      <button type="button" onClick={() => setShowNewRoleForm(false)} className="px-3 py-1.5 text-xs border border-gray-300 text-gray-700 hover:bg-gray-50">
                        Cancel
                      </button>
                      <button type="submit" className="px-3 py-1.5 text-xs bg-blue-600 text-white hover:bg-blue-700">
                        Create Role
                      </button>
                    </div>
                  </form>
                </div>
              )}

              {/* Roles Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {roles.map((role) => (
                  <div key={role.id} className="bg-gray-50 border border-gray-200 p-3">
                    <div className="flex justify-between items-start mb-2">
                      <div>
                        <h3 className="text-sm font-medium text-gray-800">{role.name}</h3>
                        <p className="text-xs text-gray-600 mt-0.5">{role.description}</p>
                      </div>
                      <span className="px-2 py-1 bg-blue-100 text-blue-800 text-xs font-medium">
                        {role.users} user{role.users !== 1 ? 's' : ''}
                      </span>
                    </div>
                    <div className="mb-2">
                      <p className="text-xs font-medium text-gray-700 mb-1">Permissions:</p>
                      <div className="flex flex-wrap gap-1">
                        {role.permissions.map((perm, idx) => (
                          <span key={idx} className="px-1.5 py-0.5 bg-white border border-gray-300 text-xs text-gray-700">
                            {perm}
                          </span>
                        ))}
                      </div>
                    </div>
                    <div className="flex space-x-1">
                      <button className="px-2 py-1 text-xs bg-blue-600 text-white hover:bg-blue-700">
                        Edit Role
                      </button>
                      <button className="px-2 py-1 text-xs bg-gray-200 text-gray-800 hover:bg-gray-300">
                        View Users
                      </button>
                      {role.users === 0 && (
                        <button className="px-2 py-1 text-xs bg-red-600 text-white hover:bg-red-700">
                          Delete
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
    </div>
  );
};

export default UsersRoles;

