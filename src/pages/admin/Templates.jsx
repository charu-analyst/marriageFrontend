import { useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import { adminService } from '../../services/index';
import { FiEdit, FiTrash2, FiPlus } from 'react-icons/fi';
import Modal from '../../components/Modal';
import Loading from '../../components/Loading';

export default function AdminTemplates() {
  const [templates, setTemplates] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    category: 'biodata',
    isPaid: false,
    price: 0,
    tags: [],
  });

  useEffect(() => {
    fetchTemplates();
  }, []);

  const fetchTemplates = async () => {
    setLoading(true);
    try {
      const response = await adminService.getTemplates();
      setTemplates(response.data);
    } catch (error) {
      toast.error('Failed to load templates');
    } finally {
      setLoading(false);
    }
  };

  const handleOpenModal = (template = null) => {
    if (template) {
      setEditingId(template._id);
      setFormData({
        title: template.title,
        description: template.description,
        category: template.category,
        isPaid: template.isPaid,
        price: template.price || 0,
        tags: template.tags || [],
      });
    } else {
      setEditingId(null);
      setFormData({
        title: '',
        description: '',
        category: 'biodata',
        isPaid: false,
        price: 0,
        tags: [],
      });
    }
    setShowModal(true);
  };

  const handleCloseModal = () => {
    setShowModal(false);
    setEditingId(null);
  };

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
    }));
  };

  const handleSubmit = async () => {
    if (!formData.title.trim()) {
      toast.error('Template title is required');
      return;
    }

    try {
      if (editingId) {
        await adminService.updateTemplate(editingId, formData);
        toast.success('Template updated successfully');
      } else {
        await adminService.createTemplate(formData);
        toast.success('Template created successfully');
      }
      handleCloseModal();
      fetchTemplates();
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to save template');
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this template?')) {
      try {
        await adminService.deleteTemplate(id);
        toast.success('Template deleted successfully');
        fetchTemplates();
      } catch (error) {
        toast.error('Failed to delete template');
      }
    }
  };

  if (loading) return <Loading />;

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold text-dark">Template Management</h1>
        <button
          onClick={() => handleOpenModal()}
          className="btn-primary flex items-center gap-2"
        >
          <FiPlus className="text-xl" />
          New Template
        </button>
      </div>

      <div className="card overflow-x-auto">
        <table className="w-full">
          <thead className="bg-light border-b">
            <tr>
              <th className="px-6 py-3 text-left text-sm font-semibold text-dark">Title</th>
              <th className="px-6 py-3 text-left text-sm font-semibold text-dark">Category</th>
              <th className="px-6 py-3 text-left text-sm font-semibold text-dark">Type</th>
              <th className="px-6 py-3 text-left text-sm font-semibold text-dark">Price</th>
              <th className="px-6 py-3 text-left text-sm font-semibold text-dark">Actions</th>
            </tr>
          </thead>
          <tbody>
            {templates.length === 0 ? (
              <tr>
                <td colSpan="5" className="px-6 py-8 text-center text-gray-500">
                  No templates found
                </td>
              </tr>
            ) : (
              templates.map((template) => (
                <tr key={template._id} className="border-b hover:bg-light">
                  <td className="px-6 py-4 text-sm font-medium text-dark">{template.title}</td>
                  <td className="px-6 py-4 text-sm text-gray-600">
                    <span className="badge bg-blue-100 text-blue-800">{template.category}</span>
                  </td>
                  <td className="px-6 py-4 text-sm">
                    <span
                      className={`badge ${
                        template.isPaid ? 'bg-purple-100 text-purple-800' : 'bg-green-100 text-green-800'
                      }`}
                    >
                      {template.isPaid ? 'Paid' : 'Free'}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-600">
                    {template.isPaid ? `₹${template.price}` : 'Free'}
                  </td>
                  <td className="px-6 py-4 text-sm space-x-2 flex">
                    <button
                      onClick={() => handleOpenModal(template)}
                      className="btn-outline flex items-center gap-1"
                    >
                      <FiEdit />
                      Edit
                    </button>
                    <button
                      onClick={() => handleDelete(template._id)}
                      className="btn-outline text-red-600 hover:bg-red-50"
                    >
                      <FiTrash2 />
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      <Modal
        isOpen={showModal}
        onClose={handleCloseModal}
        title={editingId ? 'Edit Template' : 'Create New Template'}
        size="lg"
      >
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-dark mb-1">Title</label>
            <input
              type="text"
              name="title"
              value={formData.title}
              onChange={handleInputChange}
              className="input-field"
              placeholder="Template title"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-dark mb-1">Description</label>
            <textarea
              name="description"
              value={formData.description}
              onChange={handleInputChange}
              className="input-field"
              rows="3"
              placeholder="Template description"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-dark mb-1">Category</label>
              <select
                name="category"
                value={formData.category}
                onChange={handleInputChange}
                className="input-field"
              >
                <option value="biodata">Biodata</option>
                <option value="resume">Resume</option>
                <option value="cover_letter">Cover Letter</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-dark mb-1">Type</label>
              <div className="flex items-center gap-3">
                <label className="flex items-center gap-2">
                  <input
                    type="checkbox"
                    name="isPaid"
                    checked={formData.isPaid}
                    onChange={handleInputChange}
                  />
                  <span className="text-sm">Paid</span>
                </label>
              </div>
            </div>
          </div>

          {formData.isPaid && (
            <div>
              <label className="block text-sm font-medium text-dark mb-1">Price (₹)</label>
              <input
                type="number"
                name="price"
                value={formData.price}
                onChange={handleInputChange}
                className="input-field"
                placeholder="0"
              />
            </div>
          )}

          <div>
            <label className="block text-sm font-medium text-dark mb-1">Tags</label>
            <input
              type="text"
              value={formData.tags.join(', ')}
              onChange={(e) =>
                setFormData((prev) => ({
                  ...prev,
                  tags: e.target.value.split(',').map((tag) => tag.trim()),
                }))
              }
              className="input-field"
              placeholder="Separate tags with commas"
            />
          </div>

          <div className="flex gap-3 justify-end pt-4">
            <button onClick={handleCloseModal} className="btn-outline">
              Cancel
            </button>
            <button onClick={handleSubmit} className="btn-primary">
              {editingId ? 'Update' : 'Create'}
            </button>
          </div>
        </div>
      </Modal>
    </div>
  );
}
