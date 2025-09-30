import React from 'react';
import { Link } from 'react-router-dom';
import Sidebar from '../components/Sidebar';
import { Home, BookOpen, FileText, TrendingUp, Download, Play, CheckCircle, Clock, LogOut } from 'lucide-react';

const StudentDashboard = () => {
  const sidebarItems = [
    { name: 'Home', href: '/student-dashboard', icon: Home },
    { name: 'My Lessons', href: '#', icon: BookOpen },
    { name: 'Quizzes', href: '#', icon: FileText },
    { name: 'Progress', href: '#', icon: TrendingUp },
  ];

  const enrolledLessons = [
    { id: 1, title: 'Mathematics - Algebra Basics', progress: 75, status: 'In Progress', duration: '2h 30m' },
    { id: 2, title: 'Science - Solar System', progress: 100, status: 'Completed', duration: '1h 45m' },
    { id: 3, title: 'English - Grammar Fundamentals', progress: 30, status: 'In Progress', duration: '3h 15m' },
    { id: 4, title: 'History - Ancient India', progress: 0, status: 'Not Started', duration: '2h 00m' },
  ];

  const quizScores = [
    { subject: 'Mathematics', score: 85, date: '2025-01-10' },
    { subject: 'Science', score: 92, date: '2025-01-08' },
    { subject: 'English', score: 78, date: '2025-01-05' },
  ];

  return (
    <div className="flex h-screen bg-gray-100">
      {/* Sidebar */}
      <div className="w-64 hidden md:block">
        <div className="flex flex-col h-full">
          <div className="flex items-center justify-center h-16 bg-blue-600 text-white font-bold text-xl">
            Student Dashboard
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
              <h1 className="text-2xl font-bold text-gray-900">Welcome back, Rahul!</h1>
              <p className="text-gray-600 mt-1">Continue your learning journey</p>
            </div>
            <button className="mt-4 md:mt-0 bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg flex items-center space-x-2 transition-colors">
              <Download className="h-4 w-4" />
              <span>Download Offline</span>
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
                  <p className="text-sm font-medium text-gray-600">Lessons Completed</p>
                  <p className="text-2xl font-bold text-gray-900">12</p>
                </div>
                <CheckCircle className="h-10 w-10 text-green-500" />
              </div>
            </div>
            
            <div className="bg-white p-6 rounded-xl shadow-sm">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">In Progress</p>
                  <p className="text-2xl font-bold text-gray-900">3</p>
                </div>
                <Clock className="h-10 w-10 text-yellow-500" />
              </div>
            </div>
            
            <div className="bg-white p-6 rounded-xl shadow-sm">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Quiz Average</p>
                  <p className="text-2xl font-bold text-gray-900">85%</p>
                </div>
                <TrendingUp className="h-10 w-10 text-blue-500" />
              </div>
            </div>
            
            <div className="bg-white p-6 rounded-xl shadow-sm">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Study Hours</p>
                  <p className="text-2xl font-bold text-gray-900">24h</p>
                </div>
                <BookOpen className="h-10 w-10 text-purple-500" />
              </div>
            </div>
          </div>

          {/* Enrolled Lessons */}
          <div className="bg-white rounded-xl shadow-sm">
            <div className="p-6 border-b border-gray-200">
              <h2 className="text-xl font-bold text-gray-900">My Lessons</h2>
            </div>
            <div className="p-6">
              <div className="space-y-4">
                {enrolledLessons.map((lesson) => (
                  <div key={lesson.id} className="border border-gray-200 rounded-lg p-4 hover:border-blue-300 transition-colors">
                    <div className="flex flex-col md:flex-row justify-between items-start md:items-center">
                      <div className="flex-1">
                        <h3 className="font-semibold text-gray-900 mb-2">{lesson.title}</h3>
                        <div className="flex items-center space-x-4 text-sm text-gray-600">
                          <span>Duration: {lesson.duration}</span>
                          <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                            lesson.status === 'Completed' ? 'bg-green-100 text-green-800' :
                            lesson.status === 'In Progress' ? 'bg-yellow-100 text-yellow-800' :
                            'bg-gray-100 text-gray-800'
                          }`}>
                            {lesson.status}
                          </span>
                        </div>
                        <div className="mt-3">
                          <div className="flex justify-between text-sm text-gray-600 mb-1">
                            <span>Progress</span>
                            <span>{lesson.progress}%</span>
                          </div>
                          <div className="w-full bg-gray-200 rounded-full h-2">
                            <div
                              className="bg-blue-600 h-2 rounded-full transition-all"
                              style={{ width: `${lesson.progress}%` }}
                            ></div>
                          </div>
                        </div>
                      </div>
                      <div className="mt-4 md:mt-0 ml-0 md:ml-6">
                        <button className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg flex items-center space-x-2 transition-colors">
                          <Play className="h-4 w-4" />
                          <span>Continue</span>
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Quiz Scores */}
          <div className="bg-white rounded-xl shadow-sm">
            <div className="p-6 border-b border-gray-200">
              <h2 className="text-xl font-bold text-gray-900">Recent Quiz Scores</h2>
            </div>
            <div className="p-6">
              <div className="space-y-4">
                {quizScores.map((quiz, index) => (
                  <div key={index} className="flex justify-between items-center p-4 border border-gray-200 rounded-lg">
                    <div>
                      <h3 className="font-semibold text-gray-900">{quiz.subject}</h3>
                      <p className="text-sm text-gray-600">{quiz.date}</p>
                    </div>
                    <div className={`text-2xl font-bold ${
                      quiz.score >= 90 ? 'text-green-600' :
                      quiz.score >= 75 ? 'text-blue-600' :
                      'text-yellow-600'
                    }`}>
                      {quiz.score}%
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default StudentDashboard;