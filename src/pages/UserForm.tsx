import { useEffect, useState } from 'react';
import { useNavigate, useParams, Link } from 'react-router-dom';
import {
  ArrowLeft,
  Mail,
  Phone,
  Building2,
  MapPin,
  Pencil,
  Trash2,
  Globe,
} from 'lucide-react';
import { api, User } from '../services/api';

export default function UserDetails() {
  const navigate = useNavigate();
  const { id } = useParams<{ id: string }>();
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    if (id) {
      fetchUser(id);
    }
  }, [id]);

  const fetchUser = async (userId: string) => {
    try {
      setLoading(true);
      setError(null);
      const data = await api.getUserById(userId);
      setUser(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to fetch user');
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async () => {
    if (!user || !confirm('Are you sure you want to delete this user?')) {
      return;
    }

    try {
      setDeleting(true);
      await api.deleteUser(user.id);
      navigate('/');
    } catch (err) {
      alert(err instanceof Error ? err.message : 'Failed to delete user');
      setDeleting(false);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  if (error || !user) {
    return (
      <div>
        <button
          onClick={() => navigate(-1)}
          className="flex items-center text-gray-600 hover:text-gray-900 mb-6"
        >
          <ArrowLeft className="w-5 h-5 mr-2" />
          Back
        </button>
        <div className="bg-red-50 border border-red-200 rounded-lg p-4">
          <p className="text-red-800">{error || 'User not found'}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto">
      <button
        onClick={() => navigate(-1)}
        className="flex items-center text-gray-600 hover:text-gray-900 mb-6"
      >
        <ArrowLeft className="w-5 h-5 mr-2" />
        Back
      </button>

      <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
        <div className="bg-gradient-to-r from-blue-500 to-blue-600 px-8 py-12">
          <h1 className="text-3xl font-bold text-white mb-2">{user.name}</h1>
          <p className="text-blue-100 text-lg">{user.company}</p>
        </div>

        <div className="px-8 py-6">
          <div className="grid gap-6 md:grid-cols-2 mb-8">
            <div className="space-y-4">
              <div>
                <h3 className="text-sm font-medium text-gray-500 mb-2">
                  Contact Information
                </h3>
                <div className="space-y-3">
                  <div className="flex items-center text-gray-700">
                    <Mail className="w-5 h-5 mr-3 text-gray-400" />
                    <a
                      href={`mailto:${user.email}`}
                      className="hover:text-blue-600 transition-colors"
                    >
                      {user.email}
                    </a>
                  </div>
                  <div className="flex items-center text-gray-700">
                    <Phone className="w-5 h-5 mr-3 text-gray-400" />
                    <a
                      href={`tel:${user.phone}`}
                      className="hover:text-blue-600 transition-colors"
                    >
                      {user.phone}
                    </a>
                  </div>
                  <div className="flex items-center text-gray-700">
                    <Building2 className="w-5 h-5 mr-3 text-gray-400" />
                    <span>{user.company}</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="space-y-4">
              <div>
                <h3 className="text-sm font-medium text-gray-500 mb-2">
                  Address
                </h3>
                <div className="space-y-3">
                  <div className="flex items-start text-gray-700">
                    <MapPin className="w-5 h-5 mr-3 text-gray-400 mt-0.5" />
                    <div>
                      <p>{user.street}</p>
                      <p>
                        {user.city}, {user.zipcode}
                      </p>
                    </div>
                  </div>
                  {user.lat && user.lng && (
                    <div className="flex items-center text-gray-700">
                      <Globe className="w-5 h-5 mr-3 text-gray-400" />
                      <span>
                        {user.lat}, {user.lng}
                      </span>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>

          <div className="border-t border-gray-200 pt-6">
            <div className="flex items-center space-x-4">
              <Link
                to={`/users/${user.id}/edit`}
                className="flex-1 flex items-center justify-center px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium"
              >
                <Pencil className="w-5 h-5 mr-2" />
                Edit User
              </Link>
              <button
                onClick={handleDelete}
                disabled={deleting}
                className="flex items-center justify-center px-6 py-3 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors font-medium disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <Trash2 className="w-5 h-5 mr-2" />
                {deleting ? 'Deleting...' : 'Delete User'}
              </button>
            </div>
          </div>

          <div className="mt-6 pt-6 border-t border-gray-200">
            <div className="grid grid-cols-2 gap-4 text-sm text-gray-500">
              <div>
                <span className="font-medium">Created:</span>{' '}
                {new Date(user.created_at).toLocaleDateString('en-US', {
                  year: 'numeric',
                  month: 'long',
                  day: 'numeric',
                })}
              </div>
              <div>
                <span className="font-medium">Last Updated:</span>{' '}
                {new Date(user.updated_at).toLocaleDateString('en-US', {
                  year: 'numeric',
                  month: 'long',
                  day: 'numeric',
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
