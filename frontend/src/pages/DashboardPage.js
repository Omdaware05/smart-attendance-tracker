import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Header from '../components/common/Header';
import Sidebar from '../components/common/Sidebar';
import AttendanceChart from '../components/dashboard/AttendanceChart';
import StudentList from '../components/dashboard/StudentList';
import { apiService } from '../services/api';
import { 
  FaUsers, 
  FaChartLine, 
  FaExclamationTriangle, 
  FaClock, 
  FaArrowUp, 
  FaArrowDown,
  FaGraduationCap,
  FaCalendarCheck
} from 'react-icons/fa';

const DashboardPage = () => {
  const navigate = useNavigate();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [dashboardStats, setDashboardStats] = useState(null);
  const [attendanceTrends, setAttendanceTrends] = useState(null);
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Load dashboard data on component mount
  useEffect(() => {
    loadDashboardData();
  }, []);

  const loadDashboardData = async () => {
    try {
      setLoading(true);
      setError(null);

      // Load all dashboard data in parallel
      const [statsResponse, trendsResponse, studentsResponse] = await Promise.all([
        apiService.getDashboardStats(),
        apiService.getAttendanceTrends(),
        apiService.getStudents()
      ]);

      setDashboardStats(statsResponse.data);
      setAttendanceTrends(trendsResponse.data);
      setStudents(studentsResponse.data);
    } catch (err) {
      console.error('Error loading dashboard data:', err);
      setError('Failed to load dashboard data');
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = async () => {
    try {
      await apiService.logout();
      navigate('/login');
    } catch (error) {
      console.error('Logout error:', error);
      // Force logout even if API call fails
      navigate('/login');
    }
  };

  const handleViewStudent = (student) => {
    navigate(`/students/${student.id}`);
  };

  const toggleSidebar = () => {
    setSidebarOpen(!sidebarOpen);
  };

  // Stats cards data
  const statsCards = dashboardStats ? [
    {
      title: 'Total Students',
      value: dashboardStats.totalStudents,
      icon: FaUsers,
      color: 'blue',
      change: '+12',
      changeType: 'positive',
      description: 'Enrolled students'
    },
    {
      title: 'Average Attendance',
      value: `${dashboardStats.averageAttendance}%`,
      icon: FaChartLine,
      color: 'green',
      change: '+3.5%',
      changeType: 'positive',
      description: 'Overall attendance rate'
    },
    {
      title: 'Low Performers',
      value: dashboardStats.predictedLowPerformers,
      icon: FaExclamationTriangle,
      color: 'red',
      change: '-2',
      changeType: 'negative',
      description: 'Predicted poor performance'
    },
    {
      title: 'Irregular Attendance',
      value: dashboardStats.irregularAttendanceCount,
      icon: FaClock,
      color: 'yellow',
      change: '+1',
      changeType: 'neutral',
      description: 'Students with irregular patterns'
    }
  ] : [];

  const getCardColors = (color) => {
    const colors = {
      blue: {
        bg: 'bg-blue-50',
        icon: 'text-blue-600',
        border: 'border-blue-200',
        accent: 'bg-blue-500'
      },
      green: {
        bg: 'bg-green-50',
        icon: 'text-green-600',
        border: 'border-green-200',
        accent: 'bg-green-500'
      },
      red: {
        bg: 'bg-red-50',
        icon: 'text-red-600',
        border: 'border-red-200',
        accent: 'bg-red-500'
      },
      yellow: {
        bg: 'bg-yellow-50',
        icon: 'text-yellow-600',
        border: 'border-yellow-200',
        accent: 'bg-yellow-500'
      }
    };
    return colors[color] || colors.blue;
  };

  if (loading) {
    return (
      <div className="h-screen bg-gray-50">
        <Sidebar isOpen={sidebarOpen} onToggle={toggleSidebar} onLogout={handleLogout} />
        <div className="lg:ml-64 transition-all duration-300 min-h-screen">
          <Header onLogout={handleLogout} />
          <div className="flex items-center justify-center h-full">
            <div className="text-center">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
              <p className="text-gray-600">Loading dashboard...</p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="h-screen bg-gray-50">
        <Sidebar isOpen={sidebarOpen} onToggle={toggleSidebar} onLogout={handleLogout} />
        <div className="lg:ml-64 transition-all duration-300 min-h-screen">
          <Header onLogout={handleLogout} />
          <div className="flex items-center justify-center h-full">
            <div className="text-center">
              <div className="text-red-600 text-6xl mb-4">⚠️</div>
              <h2 className="text-2xl font-semibold text-gray-900 mb-2">Error Loading Dashboard</h2>
              <p className="text-gray-600 mb-4">{error}</p>
              <button
                onClick={loadDashboardData}
                className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors"
              >
                Try Again
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="h-screen bg-gray-50">
      <Sidebar isOpen={sidebarOpen} onToggle={toggleSidebar} onLogout={handleLogout} />
      
      {/* Main Content */}
      <div className="lg:ml-64 transition-all duration-300 min-h-screen">
        <Header onLogout={handleLogout} />
        
        <main className="p-6">
          {/* Page Header */}
          <div className="mb-8">
            <div className="flex items-center space-x-3 mb-2">
              <FaGraduationCap className="w-8 h-8 text-blue-600" />
              <h1 className="text-3xl font-bold text-gray-900">Faculty Dashboard</h1>
            </div>
            <p className="text-gray-600">
              Monitor student attendance, track performance trends, and manage your classes effectively.
            </p>
          </div>

          {/* Stats Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            {statsCards.map((card, index) => {
              const Icon = card.icon;
              const colors = getCardColors(card.color);
              
              return (
                <div
                  key={index}
                  className={`${colors.bg} ${colors.border} border rounded-xl p-6 hover:shadow-md transition-all duration-200`}
                >
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-gray-600 mb-1">{card.title}</p>
                      <p className="text-3xl font-bold text-gray-900 mb-2">{card.value}</p>
                      <p className="text-xs text-gray-500">{card.description}</p>
                    </div>
                    <div className={`${colors.icon} p-3 rounded-lg bg-white shadow-sm`}>
                      <Icon className="w-6 h-6" />
                    </div>
                  </div>
                  
                  {/* Change indicator */}
                  <div className="flex items-center mt-4">
                    {card.changeType === 'positive' && (
                      <FaArrowUp className="w-3 h-3 text-green-500 mr-1" />
                    )}
                    {card.changeType === 'negative' && (
                      <FaArrowDown className="w-3 h-3 text-red-500 mr-1" />
                    )}
                    <span className={`text-sm font-medium ${
                      card.changeType === 'positive' ? 'text-green-600' : 
                      card.changeType === 'negative' ? 'text-red-600' : 'text-gray-600'
                    }`}>
                      {card.change}
                    </span>
                    <span className="text-xs text-gray-500 ml-1">vs last week</span>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Charts and Data Section */}
          <div className="grid grid-cols-1 xl:grid-cols-3 gap-6 mb-8">
            {/* Attendance Trends Chart */}
            <div className="xl:col-span-2">
              <AttendanceChart data={attendanceTrends} />
            </div>

            {/* Quick Stats Panel */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-6">Quick Insights</h3>
              
              <div className="space-y-4">
                <div className="flex items-center justify-between p-3 bg-green-50 rounded-lg">
                  <div className="flex items-center space-x-3">
                    <FaCalendarCheck className="w-5 h-5 text-green-600" />
                    <span className="text-sm font-medium text-gray-900">Classes Today</span>
                  </div>
                  <span className="text-lg font-bold text-green-600">3</span>
                </div>

                <div className="flex items-center justify-between p-3 bg-blue-50 rounded-lg">
                  <div className="flex items-center space-x-3">
                    <FaUsers className="w-5 h-5 text-blue-600" />
                    <span className="text-sm font-medium text-gray-900">Present Today</span>
                  </div>
                  <span className="text-lg font-bold text-blue-600">142</span>
                </div>

                <div className="flex items-center justify-between p-3 bg-yellow-50 rounded-lg">
                  <div className="flex items-center space-x-3">
                    <FaExclamationTriangle className="w-5 h-5 text-yellow-600" />
                    <span className="text-sm font-medium text-gray-900">Alerts</span>
                  </div>
                  <span className="text-lg font-bold text-yellow-600">2</span>
                </div>

                <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                  <div className="flex items-center space-x-3">
                    <FaChartLine className="w-5 h-5 text-gray-600" />
                    <span className="text-sm font-medium text-gray-900">Avg. Performance</span>
                  </div>
                  <span className="text-lg font-bold text-gray-900">85.2%</span>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="mt-6 space-y-3">
                <button className="w-full bg-blue-600 text-white py-2 px-4 rounded-lg hover:bg-blue-700 transition-colors font-medium">
                  Mark Attendance
                </button>
                <button className="w-full bg-gray-100 text-gray-700 py-2 px-4 rounded-lg hover:bg-gray-200 transition-colors font-medium">
                  View Reports
                </button>
              </div>
            </div>
          </div>

          {/* Student List */}
          <StudentList 
            students={students} 
            onViewStudent={handleViewStudent}
            className="mb-8"
          />

          {/* Footer */}
          <div className="text-center text-sm text-gray-500 pt-6 border-t border-gray-200">
            <p>Smart Attendance & Performance Tracker • Last updated: {new Date().toLocaleString()}</p>
          </div>
        </main>
      </div>
    </div>
  );
};

export default DashboardPage;
