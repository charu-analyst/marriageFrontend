import { useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import { adminService } from '../../services/index';
import Loading from '../../components/Loading';
import { FiUsers, FiShoppingCart, FiDownload, FiDollarSign, FiTrendingUp } from 'react-icons/fi';

export default function AdminDashboard() {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchStats();
  }, []);

  const fetchStats = async () => {
    setLoading(true);
    try {
      const response = await adminService.getDashboardStats();
      setStats(response.data);
    } catch (error) {
      toast.error('Failed to load dashboard');
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <Loading />;

  const statCards = [
    {
      title: 'Total Users',
      value: stats?.totalUsers || 0,
      icon: <FiUsers className="text-3xl text-blue-600" />,
      color: 'bg-blue-50',
    },
    {
      title: 'Total Orders',
      value: stats?.totalOrders || 0,
      icon: <FiShoppingCart className="text-3xl text-green-600" />,
      color: 'bg-green-50',
    },
    {
      title: 'Total Downloads',
      value: stats?.totalDownloads || 0,
      icon: <FiDownload className="text-3xl text-purple-600" />,
      color: 'bg-purple-50',
    },
    {
      title: 'Revenue',
      value: `₹${stats?.revenue || 0}`,
      icon: <FiDollarSign className="text-3xl text-amber-600" />,
      color: 'bg-amber-50',
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-12">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Admin Dashboard</h1>
          <p className="text-gray-600">Overview of your platform</p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {statCards.map((stat, index) => (
            <div key={index} className={`${stat.color} rounded-lg p-6`}>
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-600 text-sm font-medium mb-2">{stat.title}</p>
                  <p className="text-3xl font-bold text-gray-900">{stat.value}</p>
                </div>
                <div>{stat.icon}</div>
              </div>
            </div>
          ))}
        </div>

        {/* Quick Actions */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-12">
          <div className="card">
            <h3 className="text-lg font-bold text-gray-900 mb-4 flex items-center space-x-2">
              <FiTrendingUp />
              <span>Recent Activity</span>
            </h3>
            <div className="space-y-3">
              {[...Array(5)].map((_, i) => (
                <div key={i} className="flex items-center justify-between py-3 border-b border-gray-200 last:border-b-0">
                  <span className="text-sm text-gray-600">User activity #{i + 1}</span>
                  <span className="text-xs bg-blue-100 text-blue-800 px-2 py-1 rounded">2 mins ago</span>
                </div>
              ))}
            </div>
          </div>

          <div className="card">
            <h3 className="text-lg font-bold text-gray-900 mb-4">Quick Links</h3>
            <div className="grid grid-cols-2 gap-3">
              <a href="/admin/templates" className="p-4 bg-indigo-50 rounded-lg hover:bg-indigo-100 transition text-center">
                <p className="text-2xl mb-2">📝</p>
                <p className="text-sm font-medium text-indigo-900">Manage Templates</p>
              </a>
              <a href="/admin/users" className="p-4 bg-purple-50 rounded-lg hover:bg-purple-100 transition text-center">
                <p className="text-2xl mb-2">👥</p>
                <p className="text-sm font-medium text-purple-900">Manage Users</p>
              </a>
              <a href="#" className="p-4 bg-green-50 rounded-lg hover:bg-green-100 transition text-center">
                <p className="text-2xl mb-2">📊</p>
                <p className="text-sm font-medium text-green-900">Analytics</p>
              </a>
              <a href="#" className="p-4 bg-orange-50 rounded-lg hover:bg-orange-100 transition text-center">
                <p className="text-2xl mb-2">⚙️</p>
                <p className="text-sm font-medium text-orange-900">Settings</p>
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
