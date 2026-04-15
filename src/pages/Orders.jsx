import { useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import { orderService } from '../services/index';
import Loading from '../components/Loading';
import { FiDownload, FiEye } from 'react-icons/fi';

export default function Orders() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchOrders();
  }, []);

  const fetchOrders = async () => {
    setLoading(true);
    try {
      const response = await orderService.getOrders();
      setOrders(response.data || []);
    } catch (error) {
      toast.error('Failed to load orders');
    } finally {
      setLoading(false);
    }
  };

  const getStatusColor = (status) => {
    const colors = {
      pending: 'badge-warning',
      completed: 'badge-success',
      failed: 'badge-error',
    };
    return colors[status] || 'badge-info';
  };

  if (loading) return <Loading />;

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-8">My Orders</h1>

        {orders.length === 0 ? (
          <div className="bg-white rounded-lg shadow-md p-12 text-center">
            <p className="text-xl text-gray-600 mb-4">No orders yet</p>
            <a href="/templates" className="text-indigo-600 hover:text-indigo-700 font-medium">
              Browse templates
            </a>
          </div>
        ) : (
          <div className="grid gap-6">
            {orders.map((order) => (
              <div key={order._id} className="card">
                <div className="flex items-center justify-between">
                  <div className="flex-1">
                    <h3 className="text-lg font-bold text-gray-900 mb-2">{order.templateName}</h3>
                    <div className="flex items-center space-x-4 text-sm text-gray-600">
                      <span>Order ID: {order._id}</span>
                      <span>•</span>
                      <span>₹{order.amount}</span>
                      <span>•</span>
                      <span>{new Date(order.createdAt).toLocaleDateString()}</span>
                    </div>
                  </div>
                  <div className="flex items-center space-x-3">
                    <span className={`badge ${getStatusColor(order.status)}`}>
                      {order.status.charAt(0).toUpperCase() + order.status.slice(1)}
                    </span>
                    <button className="p-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200">
                      <FiEye size={20} />
                    </button>
                    {order.status === 'completed' && (
                      <button className="p-2 bg-indigo-100 text-indigo-600 rounded-lg hover:bg-indigo-200">
                        <FiDownload size={20} />
                      </button>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
