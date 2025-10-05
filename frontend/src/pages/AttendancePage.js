import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Header from '../components/common/Header';
import Sidebar from '../components/common/Sidebar';
import { apiService } from '../services/api';
import { 
  FaCalendarAlt, 
  FaClock, 
  FaUserCheck, 
  FaUserTimes, 
  FaSearch, 
  FaDownload,
  FaUpload,
  FaEdit,
  FaEye,
  FaGraduationCap
} from 'react-icons/fa';

const AttendancePage = () => {
  const navigate = useNavigate();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [attendanceRecords, setAttendanceRecords] = useState([]);
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split('T')[0]);
  const [selectedClass, setSelectedClass] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [markingMode, setMarkingMode] = useState(false);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      setLoading(true);
      const [studentsResponse, attendanceResponse] = await Promise.all([
        apiService.getStudents(),
        apiService.getAttendanceRecords()
      ]);
      setStudents(studentsResponse.data);
      setAttendanceRecords(attendanceResponse.data || []);
    } catch (err) {
      console.error('Error loading data:', err);
      setError('Failed to load attendance data');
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
      navigate('/login');
    }
  };

  const toggleSidebar = () => {
    setSidebarOpen(!sidebarOpen);
  };

  const handleMarkAttendance = async (studentId, status) => {
    try {
      await apiService.markAttendance({
        studentId,
        date: selectedDate,
        status,
        classId: selectedClass
      });
      // Refresh data
      loadData();
    } catch (err) {
      console.error('Error marking attendance:', err);
    }
  };

  const handleBulkMarkAttendance = async (status) => {
    try {
      const promises = filteredStudents.map(student => 
        apiService.markAttendance({
          studentId: student.id,
          date: selectedDate,
          status,
          classId: selectedClass
        })
      );
      await Promise.all(promises);
      loadData();
    } catch (err) {
      console.error('Error bulk marking attendance:', err);
    }
  };

  // Mock classes data
  const classes = [
    { id: 'cs101', name: 'Computer Science 101', time: '09:00 AM' },
    { id: 'cs102', name: 'Computer Science 102', time: '11:00 AM' },
    { id: 'cs103', name: 'Computer Science 103', time: '02:00 PM' },
    { id: 'cs104', name: 'Computer Science 104', time: '04:00 PM' }
  ];

  // Filter students based on search and class
  const filteredStudents = students.filter(student => {
    const matchesSearch = student.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         student.rollNo.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesSearch;
  });

  // Get attendance stats for selected date
  const getAttendanceStats = () => {
    const todayRecords = attendanceRecords.filter(record => 
      record.date === selectedDate && record.classId === selectedClass
    );
    
    const present = todayRecords.filter(r => r.status === 'present').length;
    const absent = todayRecords.filter(r => r.status === 'absent').length;
    const late = todayRecords.filter(r => r.status === 'late').length;
    const total = filteredStudents.length;
    
    return { present, absent, late, total };
  };

  const stats = getAttendanceStats();

  if (loading) {
    return (
      <div className="h-screen bg-gray-50">
        <Sidebar isOpen={sidebarOpen} onToggle={toggleSidebar} onLogout={handleLogout} />
        <div className="lg:ml-64 transition-all duration-300 min-h-screen">
          <Header onLogout={handleLogout} />
          <div className="flex items-center justify-center h-full">
            <div className="text-center">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
              <p className="text-gray-600">Loading attendance data...</p>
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
              <FaCalendarAlt className="w-8 h-8 text-blue-600" />
              <h1 className="text-3xl font-bold text-gray-900">Attendance Management</h1>
            </div>
            <p className="text-gray-600">
              Track and manage student attendance across different classes and dates.
            </p>
          </div>

          {/* Stats Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600 mb-1">Total Students</p>
                  <p className="text-3xl font-bold text-blue-600">{stats.total}</p>
                </div>
                <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                  <FaGraduationCap className="w-6 h-6 text-blue-600" />
                </div>
              </div>
            </div>

            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600 mb-1">Present</p>
                  <p className="text-3xl font-bold text-green-600">{stats.present}</p>
                </div>
                <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
                  <FaUserCheck className="w-6 h-6 text-green-600" />
                </div>
              </div>
            </div>

            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600 mb-1">Absent</p>
                  <p className="text-3xl font-bold text-red-600">{stats.absent}</p>
                </div>
                <div className="w-12 h-12 bg-red-100 rounded-lg flex items-center justify-center">
                  <FaUserTimes className="w-6 h-6 text-red-600" />
                </div>
              </div>
            </div>

            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600 mb-1">Late</p>
                  <p className="text-3xl font-bold text-yellow-600">{stats.late}</p>
                </div>
                <div className="w-12 h-12 bg-yellow-100 rounded-lg flex items-center justify-center">
                  <FaClock className="w-6 h-6 text-yellow-600" />
                </div>
              </div>
            </div>
          </div>

          {/* Controls */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 mb-6">
            <div className="grid grid-cols-1 lg:grid-cols-4 gap-4 mb-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Date</label>
                <input
                  type="date"
                  value={selectedDate}
                  onChange={(e) => setSelectedDate(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Class</label>
                <select
                  value={selectedClass}
                  onChange={(e) => setSelectedClass(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                >
                  <option value="all">All Classes</option>
                  {classes.map(cls => (
                    <option key={cls.id} value={cls.id}>
                      {cls.name} ({cls.time})
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Search Students</label>
                <div className="relative">
                  <FaSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                  <input
                    type="text"
                    placeholder="Search by name or roll no..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  />
                </div>
              </div>

              <div className="flex items-end space-x-2">
                <button
                  onClick={() => setMarkingMode(!markingMode)}
                  className={`flex-1 px-4 py-2 rounded-lg transition-colors ${
                    markingMode 
                      ? 'bg-green-600 text-white hover:bg-green-700' 
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  {markingMode ? 'Exit Marking' : 'Mark Attendance'}
                </button>
              </div>
            </div>

            {/* Bulk Actions */}
            {markingMode && (
              <div className="pt-4 border-t border-gray-200">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <span className="text-sm font-medium text-gray-700">Bulk Actions:</span>
                    <button
                      onClick={() => handleBulkMarkAttendance('present')}
                      className="flex items-center space-x-2 bg-green-600 text-white px-3 py-2 rounded-lg hover:bg-green-700 transition-colors"
                    >
                      <FaUserCheck className="w-4 h-4" />
                      <span>Mark All Present</span>
                    </button>
                    <button
                      onClick={() => handleBulkMarkAttendance('absent')}
                      className="flex items-center space-x-2 bg-red-600 text-white px-3 py-2 rounded-lg hover:bg-red-700 transition-colors"
                    >
                      <FaUserTimes className="w-4 h-4" />
                      <span>Mark All Absent</span>
                    </button>
                  </div>
                  
                  <div className="flex items-center space-x-2">
                    <button className="flex items-center space-x-2 bg-blue-100 text-blue-700 px-3 py-2 rounded-lg hover:bg-blue-200 transition-colors">
                      <FaDownload className="w-4 h-4" />
                      <span>Export</span>
                    </button>
                    <button className="flex items-center space-x-2 bg-gray-100 text-gray-700 px-3 py-2 rounded-lg hover:bg-gray-200 transition-colors">
                      <FaUpload className="w-4 h-4" />
                      <span>Import</span>
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Attendance Records */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
            <div className="px-6 py-4 border-b border-gray-200">
              <h3 className="text-lg font-semibold text-gray-900">
                Attendance Records - {new Date(selectedDate).toLocaleDateString()}
              </h3>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Student
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Roll No
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Class
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Time
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Status
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Actions
                    </th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  {filteredStudents.map((student) => {
                    const record = attendanceRecords.find(r => 
                      r.studentId === student.id && r.date === selectedDate
                    );
                    const status = record?.status || 'not-marked';
                    
                    return (
                      <tr key={student.id} className="hover:bg-gray-50 transition-colors duration-200">
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="flex items-center">
                            <div className="flex-shrink-0 h-10 w-10">
                              <div className="h-10 w-10 rounded-full bg-gradient-to-r from-blue-500 to-purple-600 flex items-center justify-center">
                                <FaGraduationCap className="w-5 h-5 text-white" />
                              </div>
                            </div>
                            <div className="ml-4">
                              <div className="text-sm font-medium text-gray-900">{student.name}</div>
                              <div className="text-sm text-gray-500">{student.email}</div>
                            </div>
                          </div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="text-sm font-medium text-gray-900">{student.rollNo}</div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="text-sm text-gray-900">CS101</div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="text-sm text-gray-900">09:00 AM</div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${
                            status === 'present' ? 'bg-green-100 text-green-800' :
                            status === 'absent' ? 'bg-red-100 text-red-800' :
                            status === 'late' ? 'bg-yellow-100 text-yellow-800' :
                            'bg-gray-100 text-gray-800'
                          }`}>
                            {status === 'not-marked' ? 'Not Marked' : status.charAt(0).toUpperCase() + status.slice(1)}
                          </span>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                          {markingMode ? (
                            <div className="flex items-center space-x-2">
                              <button
                                onClick={() => handleMarkAttendance(student.id, 'present')}
                                className="text-green-600 hover:text-green-900 transition-colors duration-200"
                                title="Mark Present"
                              >
                                <FaUserCheck className="w-4 h-4" />
                              </button>
                              <button
                                onClick={() => handleMarkAttendance(student.id, 'absent')}
                                className="text-red-600 hover:text-red-900 transition-colors duration-200"
                                title="Mark Absent"
                              >
                                <FaUserTimes className="w-4 h-4" />
                              </button>
                              <button
                                onClick={() => handleMarkAttendance(student.id, 'late')}
                                className="text-yellow-600 hover:text-yellow-900 transition-colors duration-200"
                                title="Mark Late"
                              >
                                <FaClock className="w-4 h-4" />
                              </button>
                            </div>
                          ) : (
                            <div className="flex items-center space-x-2">
                              <button
                                onClick={() => navigate(`/students/${student.id}`)}
                                className="text-blue-600 hover:text-blue-900 transition-colors duration-200"
                                title="View Student"
                              >
                                <FaEye className="w-4 h-4" />
                              </button>
                              <button
                                className="text-green-600 hover:text-green-900 transition-colors duration-200"
                                title="Edit Record"
                              >
                                <FaEdit className="w-4 h-4" />
                              </button>
                            </div>
                          )}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>

            {/* Table Footer */}
            <div className="px-6 py-4 border-t border-gray-200 bg-gray-50">
              <div className="flex items-center justify-between text-sm text-gray-500">
                <div>
                  Showing {filteredStudents.length} students
                </div>
                <div className="flex items-center space-x-4">
                  <span>Attendance Rate: {stats.total > 0 ? Math.round((stats.present / stats.total) * 100) : 0}%</span>
                </div>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
};

export default AttendancePage;
