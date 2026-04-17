import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { FiDownload, FiEdit, FiHeart, FiLock, FiUnlock, FiArrowLeft } from 'react-icons/fi';
import toast from 'react-hot-toast';
import { templateService, orderService } from '../services/index';
import { useAuthStore } from '../store/index';
import Loading from '../components/Loading';

export default function TemplateDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { isAuthenticated, user } = useAuthStore();
  const [template, setTemplate] = useState(null);
  const [loading, setLoading] = useState(true);
  const [isFavorite, setIsFavorite] = useState(false);

  useEffect(() => {
    fetchTemplate();
  }, [id]);

  const fetchTemplate = async () => {
    setLoading(true);
    try {
      const response = await templateService.getTemplateById(id);
      setTemplate(response.data?.data);
    } catch (error) {
      toast.error('Failed to load template');
      navigate('/templates');
    } finally {
      setLoading(false);
    }
  };

  const handleCustomize = () => {
    if (!isAuthenticated) {
      toast.error('Please login first');
      navigate('/login');
      return;
    }
    if (template.isPaid) {
      // Check if user has purchased
      toast.success('Redirecting to editor...');
    }
    navigate(`/editor/${id}`);
  };

  const handlePurchase = async () => {
    if (!isAuthenticated) {
      toast.error('Please login first');
      navigate('/login');
      return;
    }

    try {
      const response = await orderService.createOrder(id);
      // Redirect to payment page
      window.location.href = `/payment/${response.data.orderId}`;
    } catch (error) {
      toast.error('Failed to create order');
    }
  };

  if (loading) return <Loading />;

  if (!template) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <p className="text-2xl font-bold text-gray-900">Template not found</p>
          <button
            onClick={() => navigate('/templates')}
            className="mt-4 px-6 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700"
          >
            Back to Templates
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Back Button */}
        <button
          onClick={() => navigate('/templates')}
          className="flex items-center space-x-2 mb-8 text-indigo-600 hover:text-indigo-700 font-medium"
        >
          <FiArrowLeft />
          <span>Back to Templates</span>
        </button>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Preview */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-lg shadow-lg overflow-hidden">
              <img
                src={template.fileUrl || template.content?.images?.[0] || template.content?.images?.[1] || '/placeholder-template.png'}
                alt={template.title}
                className="w-full h-auto"
              />
            </div>

            {/* Description */}
            <div className="bg-white rounded-lg shadow-md p-6 mt-8">
              <h1 className="text-3xl font-bold text-gray-900 mb-2">{template.title}</h1>
              <p className="text-gray-600 mb-6">{template.description}</p>

              {/* Tags */}
              {template.tags && template.tags.length > 0 && (
                <div className="flex flex-wrap gap-2 mb-6">
                  {template.tags.map((tag, index) => (
                    <span key={index} className="badge badge-info text-sm">
                      {tag}
                    </span>
                  ))}
                </div>
              )}

              {/* Features */}
              <div>
                <h3 className="text-lg font-bold text-gray-900 mb-4">Features</h3>
                <ul className="space-y-2 text-gray-700">
                  <li className="flex items-center space-x-2">
                    <span className="text-indigo-600">✓</span>
                    <span>Professionally designed</span>
                  </li>
                  <li className="flex items-center space-x-2">
                    <span className="text-indigo-600">✓</span>
                    <span>Fully customizable</span>
                  </li>
                  <li className="flex items-center space-x-2">
                    <span className="text-indigo-600">✓</span>
                    <span>Multiple export formats</span>
                  </li>
                  <li className="flex items-center space-x-2">
                    <span className="text-indigo-600">✓</span>
                    <span>AI-powered suggestions</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-lg shadow-lg p-6 sticky top-24">
              {/* Price */}
              <div className="mb-6">
                <div className="flex items-center justify-between mb-2">
                  <h2 className="text-gray-600">Price</h2>
                  {template.isPaid ? (
                    <FiLock className="text-amber-600" />
                  ) : (
                    <FiUnlock className="text-green-600" />
                  )}
                </div>
                <div className="text-4xl font-bold text-gray-900">
                  {template.isPaid ? `₹${template.price}` : 'Free'}
                </div>
              </div>

              {/* Category */}
              <div className="mb-6 pb-6 border-b border-gray-200">
                <p className="text-sm text-gray-600 mb-1">Category</p>
                <p className="font-medium text-gray-900">{template.category}</p>
              </div>

              {/* Action Buttons */}
              <div className="space-y-3">
                <button
                  onClick={handleCustomize}
                  className="w-full py-3 bg-indigo-600 text-white rounded-lg font-bold hover:bg-indigo-700 transition flex items-center justify-center space-x-2"
                >
                  <FiEdit size={20} />
                  <span>Customize Template</span>
                </button>

                {template.isPaid && (
                  <button
                    onClick={handlePurchase}
                    className="w-full py-3 bg-green-600 text-white rounded-lg font-bold hover:bg-green-700 transition flex items-center justify-center space-x-2"
                  >
                    <span>Purchase Now</span>
                  </button>
                )}

                <button
                  onClick={() => setIsFavorite(!isFavorite)}
                  className={`w-full py-3 border-2 rounded-lg font-bold transition flex items-center justify-center space-x-2 ${isFavorite
                    ? 'bg-red-50 border-red-600 text-red-600 hover:bg-red-100'
                    : 'border-gray-300 text-gray-700 hover:border-red-600 hover:text-red-600'
                    }`}
                >
                  <FiHeart size={20} />
                  <span>{isFavorite ? 'Favorited' : 'Add to Favorites'}</span>
                </button>

                <button className="w-full py-3 border-2 border-gray-300 text-gray-700 rounded-lg font-bold hover:border-gray-400 transition flex items-center justify-center space-x-2">
                  <FiDownload size={20} />
                  <span>Preview</span>
                </button>
              </div>

              {/* Info Box */}
              <div className="mt-6 p-4 bg-blue-50 border border-blue-200 rounded-lg text-sm text-blue-800">
                <p className="font-medium mb-1">💡 Pro Tip</p>
                <p>Customize this template with your own data and download it as PDF or Word document.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
