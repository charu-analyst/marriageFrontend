import { FiLock, FiUnlock } from 'react-icons/fi';
import { Link } from 'react-router-dom';

export default function TemplateCard({ template, isFavorite, onFavoriteToggle }) {
  
  return (
    <div className="card group hover:shadow-xl transition-shadow duration-300">
      {/* Image */}
      <div className="relative mb-4 overflow-hidden rounded-lg bg-gray-100 h-40">
        <img
          src={template.fileUrl || template.content?.images?.[0] || template.content?.images?.[1] || '/placeholder-template.png'}
          alt={template.title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
        />
        <div className="absolute top-2 right-2 flex space-x-2">
          {template.isPaid && (
            <span className="badge badge-warning text-xs font-bold">PAID</span>
          )}
          {!template.isPaid && (
            <span className="badge badge-success text-xs font-bold">FREE</span>
          )}
        </div>
      </div>

      {/* Content */}
      <div className="space-y-3">
        <div>
          <h3 className="font-bold text-lg line-clamp-2 mb-1">{template.title}</h3>
          <p className="text-sm text-gray-600 line-clamp-2">{template.description}</p>
        </div>

        {/* Category Badge */}
        <div className="flex items-center space-x-2 flex-wrap">
          <span className="text-xs bg-indigo-100 text-indigo-800 px-2 py-1 rounded-full font-medium">
            {template.category}
          </span>
          {template.tags && template.tags.slice(0, 2).map((tag, i) => (
            <span key={i} className="text-xs bg-gray-100 text-gray-700 px-2 py-1 rounded-full">
              {tag}
            </span>
          ))}
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between pt-2 border-t border-gray-200">
          <div className="flex items-center space-x-1">
            {template.isPaid ? (
              <>
                <FiLock size={16} className="text-amber-600" />
                <span className="font-bold text-lg text-gray-900">₹{template.price}</span>
              </>
            ) : (
              <>
                <FiUnlock size={16} className="text-green-600" />
                <span className="font-bold text-gray-500">Free</span>
              </>
            )}
          </div>
          <Link
            to={`/templates/${template._id}`}
            className="px-3 py-1 bg-indigo-600 text-white text-sm rounded-lg hover:bg-indigo-700 transition"
          >
            View
          </Link>
        </div>
      </div>
    </div>
  );
}
