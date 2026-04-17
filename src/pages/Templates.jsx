import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { FiSearch, FiFilter } from 'react-icons/fi';
import TemplateCard from '../components/TemplateCard';
import Loading from '../components/Loading';
import toast from 'react-hot-toast';
import { templateService } from '../services/index';

const ALLOWED_CATEGORIES = [
  { label: 'Marriage Biodata', value: 'BIODATA' },
  { label: 'Resume', value: 'RESUME' },
  { label: 'Cover Letter', value: 'COVER_LETTER' },
  { label: 'Wedding Card', value: 'WEDDING_CARD' },
  { label: 'Invitation', value: 'INVITATION' },
];

export default function Templates() {
  const [templates, setTemplates] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchParams, setSearchParams] = useSearchParams();

  const getInitialCategory = () => {
    const categoryParam = searchParams.get('category') || '';
    const matchedCategory = ALLOWED_CATEGORIES.find(
      (cat) => cat.value === categoryParam || cat.label === categoryParam,
    );
    return matchedCategory ? matchedCategory.value : 'BIODATA';
  };

  const [filters, setFilters] = useState({
    search: searchParams.get('search') || '',
    category: getInitialCategory(),
    type: searchParams.get('type') || '',
  });

  useEffect(() => {
    fetchTemplates();
  }, [filters]);

  const fetchTemplates = async () => {
    setLoading(true);
    try {
      const params = {};
      if (filters.search) params.search = filters.search;
      if (filters.category) params.category = filters.category;
      if (filters.type && filters.type !== 'all') {
        params.isPaid = filters.type === 'paid';
      }

      const response = await templateService.getAllTemplates(params);
      console.log("response=========",response);
      
      setTemplates(response.data?.data || []);
    } catch (error) {
      toast.error('Failed to load templates');
      console.error('Failed to fetch templates:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleFilterChange = (key, value) => {
    const newFilters = { ...filters, [key]: value };
    setFilters(newFilters);

    const params = new URLSearchParams();
    if (newFilters.search) params.set('search', newFilters.search);
    if (newFilters.category) params.set('category', newFilters.category);
    if (newFilters.type) params.set('type', newFilters.type);
    setSearchParams(params);
  };

  const types = [
    { label: 'All Templates', value: 'all' },
    { label: 'Free', value: 'free' },
    { label: 'Paid', value: 'paid' },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Professional Templates</h1>
          <p className="text-xl text-gray-600">Browse and customize our collection of premium templates</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8 mb-12">
          <div className="lg:col-span-1">
            <div className="bg-white rounded-lg shadow-md p-6 sticky top-24">
              <h2 className="text-lg font-bold mb-6 flex items-center space-x-2">
                <FiFilter />
                <span>Filters</span>
              </h2>

              <div className="mb-6">
                <label className="block text-sm font-medium text-gray-700 mb-2">Search</label>
                <div className="relative">
                  <FiSearch className="absolute left-3 top-3 text-gray-400" />
                  <input
                    type="text"
                    placeholder="Search templates..."
                    value={filters.search}
                    onChange={(e) => handleFilterChange('search', e.target.value)}
                    className="input-field pl-10"
                  />
                </div>
              </div>

              <div className="mb-6">
                <label className="block text-sm font-medium text-gray-700 mb-3">Category</label>
                <div className="space-y-2">
                  {['All', ...ALLOWED_CATEGORIES].map((cat) => (
                    <label key={cat.value || cat} className="flex items-center">
                      <input
                        type="radio"
                        name="category"
                        value={cat === 'All' ? '' : cat.value}
                        checked={filters.category === (cat === 'All' ? '' : cat.value)}
                        onChange={(e) => handleFilterChange('category', e.target.value)}
                        className="mr-2"
                      />
                      <span className="text-gray-700">{cat.label || cat}</span>
                    </label>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-3">Template Type</label>
                <div className="space-y-2">
                  {types.map((type) => (
                    <label key={type.value} className="flex items-center">
                      <input
                        type="radio"
                        name="type"
                        value={type.value}
                        checked={filters.type === type.value}
                        onChange={(e) => handleFilterChange('type', e.target.value)}
                        className="mr-2"
                      />
                      <span className="text-gray-700">{type.label}</span>
                    </label>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-3">
            {loading ? (
              <Loading />
            ) : templates.length === 0 ? (
              <div className="text-center py-12">
                <p className="text-xl text-gray-600">No templates found. Try adjusting your filters.</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {templates.map((template) => (
                  <TemplateCard key={template._id} template={template} />
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
