import { useAuth } from '../context/AuthContext';
import { LogOut, FileText, Sparkles, CheckCircle, User } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const Dashboard = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm">
        <div className="container mx-auto px-4 py-4 flex justify-between items-center">
          <h1 className="text-2xl font-bold text-gray-800">
            Smart Resume Builder
          </h1>

          <div className="flex items-center gap-4">
            <button
              onClick={() => navigate('/profile')}
              className="flex items-center gap-2 px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition"
            >
              <User size={18} />
              Profile
            </button>

            <button
              onClick={handleLogout}
              className="flex items-center gap-2 px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition"
            >
              <LogOut size={18} />
              Logout
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h2 className="text-3xl font-bold text-gray-800 mb-2">
            Dashboard
          </h2>
          <p className="text-gray-600">
            Create and manage your professional resumes
          </p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">

          <div className="bg-white rounded-lg shadow-md p-6 border-l-4 border-blue-500">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 text-sm">Total Resumes</p>
                <p className="text-3xl font-bold text-gray-800">0</p>
              </div>
              <FileText className="text-blue-500" size={40} />
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-md p-6 border-l-4 border-purple-500">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 text-sm">AI Suggestions Used</p>
                <p className="text-3xl font-bold text-gray-800">0</p>
              </div>
              <Sparkles className="text-purple-500" size={40} />
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-md p-6 border-l-4 border-green-500">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 text-sm">ATS Score Average</p>
                <p className="text-3xl font-bold text-gray-800">0%</p>
              </div>
              <CheckCircle className="text-green-500" size={40} />
            </div>
          </div>

        </div>

        {/* Quick Actions */}
        <div className="bg-white rounded-lg shadow-md p-6">
          <h3 className="text-xl font-semibold text-gray-800 mb-4">
            Quick Actions
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">

            {/* Create Resume */}
            <button
              onClick={() => navigate('/resume')}
              className="p-4 border-2 border-blue-300 rounded-lg bg-blue-50 text-left hover:bg-blue-100 transition"
            >
              <FileText className="text-blue-500 mb-2" size={24} />
              <p className="font-semibold text-gray-800">
                Create New Resume
              </p>
              <p className="text-sm text-gray-600">
                Build your professional resume
              </p>
            </button>

            {/* AI Assistant */}
            <div className="p-4 border-2 border-dashed border-gray-300 rounded-lg bg-gray-50 opacity-60">
              <Sparkles className="text-purple-500 mb-2" size={24} />
              <p className="font-semibold text-gray-800">
                AI Resume Assistant
              </p>
              <p className="text-sm text-gray-600">
                Coming Soon
              </p>
            </div>

          </div>
        </div>

        {/* User Information */}
        <div className="mt-8 bg-white rounded-lg shadow-md p-6">
          <h3 className="text-xl font-semibold text-gray-800 mb-4">
            Account Information
          </h3>

          <div className="space-y-3">
            <div>
              <p className="text-sm text-gray-600">Name</p>
              <p className="text-gray-800 font-medium">
                {user?.name}
              </p>
            </div>

            <div>
              <p className="text-sm text-gray-600">Email</p>
              <p className="text-gray-800 font-medium">
                {user?.email}
              </p>
            </div>

            <div>
              <p className="text-sm text-gray-600">Member Since</p>
              <p className="text-gray-800 font-medium">
                {user?.createdAt
                  ? new Date(user.createdAt).toLocaleDateString()
                  : "N/A"}
              </p>
            </div>
          </div>
        </div>

      </main>
    </div>
  );
};

export default Dashboard;