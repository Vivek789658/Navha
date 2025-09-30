import React from 'react';
import { Link } from 'react-router-dom';
import Sidebar from '../components/Sidebar';
import { Home, Users, Upload, BarChart3, LogOut, Plus, User, TrendingUp, BookOpen, Award } from 'lucide-react';

const TeacherDashboard = () => {
  const sidebarItems = [
    { name: 'Home', href: '/teacher-dashboard', icon: Home },
    { name: 'Manage Students', href: '#', icon: Users },
    { name: 'Upload Content', href: '#', icon: Upload },
    { name: 'Reports', href: '#', icon: BarChart3 },
  ];

  const students = [
    { id: 1, name: 'Rahul Sharma', progress: 78, lessonsCompleted: 12, lastActive: '2 hours ago' },
    { id: 2, name: 'Priya Patel', progress: 92, lessonsCompleted: 18, lastActive: '1 day ago' },
    { id: 3, name: 'Amit Kumar', progress: 65, lessonsCompleted: 8, lastActive: '3 hours ago' },
    { id: 4, name: 'Sunita Singh', progress: 88, lessonsCompleted: 15, lastActive: '30 minutes ago' },
  ];

  const recentUploads = [
    { title: 'Mathematics - Quadratic Equations', date: '2025-01-10', status: 'Published' },
    { title: 'Science - Photosynthesis', date: '2025-01-09', status: 'Draft' },
    { title: 'English - Essay Writing', date: '2025-01-08', status: 'Published' },
  ];

  return (
    <div className="flex h-screen bg-gray-100">
      {/* Sidebar */}
      <div className="w-64 hidden md:block">
        <div className="flex flex-col h-full">
          <div className="flex items-center justify-center h-16 bg-blue-600 text-white font-bold text-xl">
            Teacher Dashboard
          </div>
          <Sidebar items={sidebarItems} />
          <div className="p-4 mt-auto">
            <Link
              to="/"
              className="flex items-center space-x-2 text-gray-700 hover:text-red-600 transition-colors"
            >
              <LogOut className="h-5 w-5" />
              <span>Logout</span>
            </Link>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 overflow-auto">
        {/* Header */}
        <div className="bg-white shadow-sm p-6">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center">
            <div>
              <h1 className="text-2xl font-bold text-gray-900">Welcome, Mrs. Sharma!</h1>
              <p className="text-gray-600 mt-1">Manage your classroom and track student progress</p>
            </div>
            <button className="mt-4 md:mt-0 bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg flex items-center space-x-2 transition-colors">
              <Plus className="h-4 w-4" />
              <span>Upload New Content</span>
            </button>
          </div>
        </div>

        {/* Dashboard Content */}
        <div className="p-6 space-y-6">
          {/* Stats Cards */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <div className="bg-white p-6 rounded-xl shadow-sm">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Total Students</p>
                  <p className="text-2xl font-bold text-gray-900">45</p>
                </div>
                <User className="h-10 w-10 text-blue-500" />
              </div>
            </div>
            
            <div className="bg-white p-6 rounded-xl shadow-sm">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Active Students</p>
                  <p className="text-2xl font-bold text-gray-900">38</p>
                </div>
                <TrendingUp className="h-10 w-10 text-green-500" />
              </div>
            </div>
            
            <div className="bg-white p-6 rounded-xl shadow-sm">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Lessons Created</p>
                  <p className="text-2xl font-bold text-gray-900">23</p>
                </div>
                <BookOpen className="h-10 w-10 text-purple-500" />
              </div>
            </div>
            
            <div className="bg-white p-6 rounded-xl shadow-sm">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Class Average</p>
                  <p className="text-2xl font-bold text-gray-900">82%</p>
                </div>
                <Award className="h-10 w-10 text-yellow-500" />
              </div>
            </div>
          </div>

          {/* Student Progress */}
          <div className="bg-white rounded-xl shadow-sm">
            <div className="p-6 border-b border-gray-200">
              <div className="flex justify-between items-center">
                <h2 className="text-xl font-bold text-gray-900">Student Progress</h2>
                <button className="text-blue-600 hover:text-blue-700 text-sm font-medium">
                  View All Students
                </button>
              </div>
            </div>
            <div className="p-6">
              <div className="space-y-4">
                {students.map((student) => (
                  <div key={student.id} className="border border-gray-200 rounded-lg p-4 hover:border-blue-300 transition-colors">
                    <div className="flex flex-col md:flex-row justify-between items-start md:items-center">
                      <div className="flex-1">
                        <div className="flex items-center space-x-3 mb-2">
                          <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                            <User className="h-5 w-5 text-blue-600" />
                          </div>
                          <div>
                            <h3 className="font-semibold text-gray-900">{student.name}</h3>
                            <p className="text-sm text-gray-600">Last active: {student.lastActive}</p>
                          </div>
                        </div>
                        <div className="flex items-center space-x-6 text-sm text-gray-600 mb-3">
                          <span>Lessons completed: {student.lessonsCompleted}</span>
                        </div>
                        <div>
                          <div className="flex justify-between text-sm text-gray-600 mb-1">
                            <span>Overall Progress</span>
                            <span>{student.progress}%</span>
                          </div>
                          <div className="w-full bg-gray-200 rounded-full h-2">
                            <div
                              className="bg-blue-600 h-2 rounded-full transition-all"
                              style={{ width: `${student.progress}%` }}
                            ></div>
                          </div>
                        </div>
                      </div>
                      <div className="mt-4 md:mt-0 ml-0 md:ml-6">
                        <button className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg text-sm transition-colors">
                          View Details
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Content Upload Section */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Upload New Content */}
            <div className="bg-white rounded-xl shadow-sm">
              <div className="p-6 border-b border-gray-200">
                <h2 className="text-xl font-bold text-gray-900">Upload New Content</h2>
              </div>
              <div className="p-6">
                <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center hover:border-blue-400 transition-colors">
                  <Upload className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                  <h3 className="text-lg font-medium text-gray-900 mb-2">Upload Learning Materials</h3>
                  <p className="text-gray-600 mb-4">Drag and drop files or click to browse</p>
                  <button className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg transition-colors">
                    Choose Files
                  </button>
                </div>
              </div>
            </div>

            {/* Recent Uploads */}
            <div className="bg-white rounded-xl shadow-sm">
              <div className="p-6 border-b border-gray-200">
                <h2 className="text-xl font-bold text-gray-900">Recent Uploads</h2>
              </div>
              <div className="p-6">
                <div className="space-y-4">
                  {recentUploads.map((upload, index) => (
                    <div key={index} className="flex justify-between items-center p-3 border border-gray-200 rounded-lg">
                      <div>
                        <h3 className="font-medium text-gray-900">{upload.title}</h3>
                        <p className="text-sm text-gray-600">{upload.date}</p>
                      </div>
                      <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                        upload.status === 'Published' ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'
                      }`}>
                        {upload.status}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TeacherDashboard;