import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { FiDownload, FiSave, FiX, FiChevronDown } from 'react-icons/fi';
import toast from 'react-hot-toast';
import { templateService, downloadService } from '../services/index';
import { useTemplateStore } from '../store/index';
import Loading from '../components/Loading';
import Modal from '../components/Modal';

export default function Editor() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [template, setTemplate] = useState(null);
  const [loading, setLoading] = useState(true);
  const [formData, setFormData] = useState({});
  const [exportFormat, setExportFormat] = useState('pdf');
  const [showExportModal, setShowExportModal] = useState(false);
  const [downloading, setDownloading] = useState(false);

  const { saveCustomization } = useTemplateStore();

  useEffect(() => {
    fetchTemplate();
  }, [id]);

  const fetchTemplate = async () => {
    setLoading(true);
    try {
      const response = await templateService.getTemplateById(id);
      setTemplate(response.data);
      // Initialize form data with template defaults
      setFormData({
        fullName: '',
        email: '',
        phone: '',
        address: '',
        photo: '',
        summary: '',
        experience: [],
        education: [],
        skills: [],
      });
    } catch (error) {
      toast.error('Failed to load template');
      navigate('/templates');
    } finally {
      setLoading(false);
    }
  };

  const handleFormChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleAddArrayItem = (field) => {
    setFormData((prev) => ({
      ...prev,
      [field]: [...prev[field], {}],
    }));
  };

  const handleArrayItemChange = (field, index, subField, value) => {
    setFormData((prev) => {
      const updated = [...prev[field]];
      updated[index] = { ...updated[index], [subField]: value };
      return { ...prev, [field]: updated };
    });
  };

  const handleRemoveArrayItem = (field, index) => {
    setFormData((prev) => ({
      ...prev,
      [field]: prev[field].filter((_, i) => i !== index),
    }));
  };

  const handleSave = async () => {
    try {
      saveCustomization(id, formData);
      toast.success('Template saved locally');
    } catch (error) {
      toast.error('Failed to save template');
    }
  };

  const handleDownload = async () => {
    setDownloading(true);
    try {
      const response = await downloadService.downloadTemplate(id, exportFormat);
      const url = window.URL.createObjectURL(new Blob([response.data]));
      const link = document.createElement('a');
      link.href = url;
      link.setAttribute('download', `template.${exportFormat}`);
      document.body.appendChild(link);
      link.click();
      link.parentElement.removeChild(link);
      toast.success('Template downloaded successfully');
      setShowExportModal(false);
    } catch (error) {
      toast.error('Failed to download template');
    } finally {
      setDownloading(false);
    }
  };

  if (loading) return <Loading />;

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-8 bg-white rounded-lg shadow-md p-6">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">{template?.title}</h1>
            <p className="text-gray-600 mt-1">Customize your template with your information</p>
          </div>
          <div className="flex items-center space-x-3">
            <button
              onClick={handleSave}
              className="flex items-center space-x-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
            >
              <FiSave size={20} />
              <span>Save</span>
            </button>
            <button
              onClick={() => setShowExportModal(true)}
              className="flex items-center space-x-2 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition"
            >
              <FiDownload size={20} />
              <span>Download</span>
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Form Panel */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-lg shadow-md p-6 max-h-[calc(100vh-200px)] overflow-y-auto">
              <h2 className="text-xl font-bold text-gray-900 mb-6">Your Information</h2>

              {/* Basic Info */}
              <div className="space-y-4 mb-8">
                <h3 className="text-sm font-bold text-gray-700 uppercase tracking-wide">Personal Info</h3>
                <input
                  type="text"
                  name="fullName"
                  placeholder="Full Name"
                  value={formData.fullName || ''}
                  onChange={handleFormChange}
                  className="input-field"
                />
                <input
                  type="email"
                  name="email"
                  placeholder="Email Address"
                  value={formData.email || ''}
                  onChange={handleFormChange}
                  className="input-field"
                />
                <input
                  type="tel"
                  name="phone"
                  placeholder="Phone Number"
                  value={formData.phone || ''}
                  onChange={handleFormChange}
                  className="input-field"
                />
                <input
                  type="text"
                  name="address"
                  placeholder="Address"
                  value={formData.address || ''}
                  onChange={handleFormChange}
                  className="input-field"
                />
              </div>

              {/* Summary */}
              <div className="mb-8">
                <h3 className="text-sm font-bold text-gray-700 uppercase tracking-wide mb-3">Summary</h3>
                <textarea
                  name="summary"
                  placeholder="Your professional summary..."
                  value={formData.summary || ''}
                  onChange={handleFormChange}
                  className="input-field h-32"
                />
              </div>

              {/* Skills */}
              <div className="mb-8">
                <div className="flex items-center justify-between mb-3">
                  <h3 className="text-sm font-bold text-gray-700 uppercase tracking-wide">Skills</h3>
                  <button
                    onClick={() => handleAddArrayItem('skills')}
                    className="text-sm bg-indigo-600 text-white px-2 py-1 rounded hover:bg-indigo-700"
                  >
                    + Add
                  </button>
                </div>
                <div className="space-y-2">
                  {formData.skills?.map((skill, index) => (
                    <div key={index} className="flex gap-2">
                      <input
                        type="text"
                        placeholder="Skill"
                        value={skill.name || ''}
                        onChange={(e) =>
                          handleArrayItemChange('skills', index, 'name', e.target.value)
                        }
                        className="input-field flex-1"
                      />
                      <button
                        onClick={() => handleRemoveArrayItem('skills', index)}
                        className="text-red-600 hover:text-red-700 p-2"
                      >
                        <FiX size={20} />
                      </button>
                    </div>
                  ))}
                </div>
              </div>

              {/* Experience */}
              <div className="mb-8">
                <div className="flex items-center justify-between mb-3">
                  <h3 className="text-sm font-bold text-gray-700 uppercase tracking-wide">Experience</h3>
                  <button
                    onClick={() => handleAddArrayItem('experience')}
                    className="text-sm bg-indigo-600 text-white px-2 py-1 rounded hover:bg-indigo-700"
                  >
                    + Add
                  </button>
                </div>
                <div className="space-y-4">
                  {formData.experience?.map((exp, index) => (
                    <div key={index} className="border border-gray-200 rounded-lg p-4">
                      <div className="flex justify-between items-start mb-3">
                        <h4 className="font-medium text-gray-900">Experience {index + 1}</h4>
                        <button
                          onClick={() => handleRemoveArrayItem('experience', index)}
                          className="text-red-600 hover:text-red-700"
                        >
                          <FiX size={18} />
                        </button>
                      </div>
                      <input
                        type="text"
                        placeholder="Job Title"
                        value={exp.title || ''}
                        onChange={(e) =>
                          handleArrayItemChange('experience', index, 'title', e.target.value)
                        }
                        className="input-field text-sm mb-2"
                      />
                      <input
                        type="text"
                        placeholder="Company"
                        value={exp.company || ''}
                        onChange={(e) =>
                          handleArrayItemChange('experience', index, 'company', e.target.value)
                        }
                        className="input-field text-sm mb-2"
                      />
                      <textarea
                        placeholder="Description"
                        value={exp.description || ''}
                        onChange={(e) =>
                          handleArrayItemChange(
                            'experience',
                            index,
                            'description',
                            e.target.value
                          )
                        }
                        className="input-field text-sm h-20"
                      />
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Preview Panel */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-lg shadow-md p-8 min-h-screen">
              {/* Live Preview */}
              <div className="space-y-6">
                {/* Header */}
                <div className="text-center border-b-2 border-gray-200 pb-6">
                  <h1 className="text-4xl font-bold text-gray-900">{formData.fullName || 'Your Name'}</h1>
                  <div className="flex justify-center space-x-4 text-gray-600 mt-2 text-sm">
                    {formData.email && <span>{formData.email}</span>}
                    {formData.phone && <span>•</span>}
                    {formData.phone && <span>{formData.phone}</span>}
                  </div>
                  {formData.address && (
                    <p className="text-gray-600 text-sm mt-1">{formData.address}</p>
                  )}
                </div>

                {/* Summary */}
                {formData.summary && (
                  <div>
                    <h2 className="text-xl font-bold text-gray-900 mb-2">Professional Summary</h2>
                    <p className="text-gray-700 leading-relaxed">{formData.summary}</p>
                  </div>
                )}

                {/* Skills */}
                {formData.skills && formData.skills.length > 0 && (
                  <div>
                    <h2 className="text-xl font-bold text-gray-900 mb-3">Skills</h2>
                    <div className="flex flex-wrap gap-2">
                      {formData.skills.map((skill, index) => (
                        skill.name && (
                          <span key={index} className="badge badge-info">
                            {skill.name}
                          </span>
                        )
                      ))}
                    </div>
                  </div>
                )}

                {/* Experience */}
                {formData.experience && formData.experience.length > 0 && (
                  <div>
                    <h2 className="text-xl font-bold text-gray-900 mb-3">Experience</h2>
                    <div className="space-y-4">
                      {formData.experience.map((exp, index) => (
                        (exp.title || exp.company) && (
                          <div key={index} className="border-l-4 border-indigo-600 pl-4">
                            <h3 className="font-bold text-gray-900">{exp.title}</h3>
                            <p className="text-gray-600 text-sm">{exp.company}</p>
                            {exp.description && (
                              <p className="text-gray-700 mt-2 text-sm">{exp.description}</p>
                            )}
                          </div>
                        )
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Export Modal */}
      <Modal
        isOpen={showExportModal}
        title="Download Template"
        onClose={() => setShowExportModal(false)}
        size="md"
      >
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-3">
              Select Format
            </label>
            <div className="space-y-2">
              {[
                { value: 'pdf', label: 'PDF Document (.pdf)' },
                { value: 'docx', label: 'Word Document (.docx)' },
              ].map((format) => (
                <label key={format.value} className="flex items-center p-3 border border-gray-300 rounded-lg cursor-pointer hover:bg-gray-50">
                  <input
                    type="radio"
                    name="format"
                    value={format.value}
                    checked={exportFormat === format.value}
                    onChange={(e) => setExportFormat(e.target.value)}
                    className="mr-3"
                  />
                  <span className="text-gray-900">{format.label}</span>
                </label>
              ))}
            </div>
          </div>

          <div className="flex gap-3 pt-4">
            <button
              onClick={() => setShowExportModal(false)}
              className="flex-1 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 font-medium"
            >
              Cancel
            </button>
            <button
              onClick={handleDownload}
              disabled={downloading}
              className="flex-1 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 font-medium disabled:opacity-50 flex items-center justify-center space-x-2"
            >
              {downloading ? (
                <>
                  <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                  <span>Downloading...</span>
                </>
              ) : (
                <>
                  <FiDownload size={18} />
                  <span>Download</span>
                </>
              )}
            </button>
          </div>
        </div>
      </Modal>
    </div>
  );
}
