import React, { useState } from 'react';
import { FaUser, FaEye, FaExclamationTriangle, FaCheckCircle } from 'react-icons/fa';

const StudentList = ({ students = [], onViewStudent, className = "" }) => {
  const [sortBy, setSortBy] = useState('attendance');
  const [sortOrder, setSortOrder] = useState('desc');
  const [filterStatus, setFilterStatus] = useState('all');

  // Default mock data if none provided
  const defaultStudents = [
    {
      id: 1,
      name: 'Alice Johnson',
      rollNo: 'CS001',
      attendance: 95,
      predictedPerformance: 'Excellent',
      status: 'Normal',
      lastSeen: '2 days ago'
    },
    {
      id: 2,
      name: 'Bob Smith',
      rollNo: 'CS002',
      attendance: 78,
      predictedPerformance: 'Good',
      status: 'Irregular',
      lastSeen: '1 week ago'
    },
    {
      id: 3,
      name: 'Carol Davis',
      rollNo: 'CS003',
      attendance: 92,
      predictedPerformance: 'Excellent',
      status: 'Normal',
      lastSeen: '1 day ago'
    },
    {
      id: 4,
      name: 'David Wilson',
      rollNo: 'CS004',
      attendance: 65,
      predictedPerformance: 'Poor',
      status: 'Irregular',
      lastSeen: '3 days ago'
    },
    {
      id: 5,
      name: 'Emma Brown',
      rollNo: 'CS005',
      attendance: 88,
      predictedPerformance: 'Good',
      status: 'Normal',
      lastSeen: '1 day ago'
    },
    {
      id: 6,
      name: 'Frank Miller',
      rollNo: 'CS006',
      attendance: 82,
      predictedPerformance: 'Good',
      status: 'Normal',
      lastSeen: '2 days ago'
    }
  ];

  const studentData = students.length > 0 ? students : defaultStudents;

  // Filter and sort students
  const filteredStudents = studentData
    .filter(student => filterStatus === 'all' || student.status === filterStatus)
    .sort((a, b) => {
      let aVal = a[sortBy];
      let bVal = b[sortBy];
      
      if (sortBy === 'attendance') {
        aVal = parseFloat(aVal);
        bVal = parseFloat(bVal);
      }
      
      if (sortOrder === 'asc') {
        return aVal > bVal ? 1 : -1;
      } else {
        return aVal < bVal ? 1 : -1;
      }
    });

  const getStatusColor = (status) => {
    switch (status) {
      case 'Normal':
        return 'bg-green-100 text-green-800';
      case 'Irregular':
        return 'bg-yellow-100 text-yellow-800';
      case 'At Risk':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const getPerformanceColor = (performance) => {
    switch (performance) {
      case 'Excellent':
        return 'text-green-600';
      case 'Good':
        return 'text-blue-600';
      case 'Average':
        return 'text-yellow-600';
      case 'Poor':
        return 'text-red-600';
      default:
        return 'text-gray-600';
    }
  };

  const getAttendanceColor = (attendance) => {
    if (attendance >= 90) return 'text-green-600';
    if (attendance >= 80) return 'text-blue-600';
    if (attendance >= 70) return 'text-yellow-600';
    return 'text-red-600';
  };

  return (
    <div className={`bg-white rounded-xl shadow-sm border border-gray-200 ${className}`}>
      {/* Header */}
      <div className="px-6 py-4 border-b border-gray-200">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h3 className="text-lg font-semibold text-gray-900">Student Overview</h3>
            <p className="text-sm text-gray-500 mt-1">Manage and monitor student performance</p>
          </div>
          
          {/* Filters */}
          <div className="flex flex-wrap items-center gap-3">
            <select
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value)}
              className="px-3 py-2 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            >
              <option value="all">All Status</option>
              <option value="Normal">Normal</option>
              <option value="Irregular">Irregular</option>
              <option value="At Risk">At Risk</option>
            </select>
            
            <select
              value={`${sortBy}-${sortOrder}`}
              onChange={(e) => {
                const [field, order] = e.target.value.split('-');
                setSortBy(field);
                setSortOrder(order);
              }}
              className="px-3 py-2 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            >
              <option value="attendance-desc">Attendance (High to Low)</option>
              <option value="attendance-asc">Attendance (Low to High)</option>
              <option value="name-asc">Name (A to Z)</option>
              <option value="name-desc">Name (Z to A)</option>
            </select>
          </div>
        </div>
      </div>

      {/* Table */}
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
                Attendance
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Performance
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Status
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Last Seen
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Actions
              </th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {filteredStudents.map((student) => (
              <tr key={student.id} className="hover:bg-gray-50 transition-colors duration-200">
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="flex items-center">
                    <div className="flex-shrink-0 h-10 w-10">
                      <div className="h-10 w-10 rounded-full bg-gradient-to-r from-blue-500 to-purple-600 flex items-center justify-center">
                        <FaUser className="w-5 h-5 text-white" />
                      </div>
                    </div>
                    <div className="ml-4">
                      <div className="text-sm font-medium text-gray-900">{student.name}</div>
                      <div className="text-sm text-gray-500">ID: {student.id}</div>
                    </div>
                  </div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="text-sm font-medium text-gray-900">{student.rollNo}</div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="flex items-center">
                    <div className={`text-sm font-semibold ${getAttendanceColor(student.attendance)}`}>
                      {student.attendance}%
                    </div>
                    <div className="ml-2 w-16 bg-gray-200 rounded-full h-2">
                      <div 
                        className={`h-2 rounded-full ${student.attendance >= 90 ? 'bg-green-500' : student.attendance >= 80 ? 'bg-blue-500' : student.attendance >= 70 ? 'bg-yellow-500' : 'bg-red-500'}`}
                        style={{ width: `${student.attendance}%` }}
                      ></div>
                    </div>
                  </div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="flex items-center">
                    <div className={`text-sm font-medium ${getPerformanceColor(student.predictedPerformance)}`}>
                      {student.predictedPerformance}
                    </div>
                    {student.predictedPerformance === 'Excellent' && (
                      <FaCheckCircle className="ml-1 w-4 h-4 text-green-500" />
                    )}
                    {student.predictedPerformance === 'Poor' && (
                      <FaExclamationTriangle className="ml-1 w-4 h-4 text-red-500" />
                    )}
                  </div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getStatusColor(student.status)}`}>
                    {student.status}
                  </span>
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                  {student.lastSeen}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                  <button
                    onClick={() => onViewStudent && onViewStudent(student)}
                    className="text-blue-600 hover:text-blue-900 transition-colors duration-200 flex items-center space-x-1"
                  >
                    <FaEye className="w-4 h-4" />
                    <span>View</span>
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Footer */}
      <div className="px-6 py-4 border-t border-gray-200 bg-gray-50">
        <div className="flex items-center justify-between text-sm text-gray-500">
          <div>
            Showing {filteredStudents.length} of {studentData.length} students
          </div>
          <div className="flex items-center space-x-4">
            <span>Total Students: {studentData.length}</span>
            <span>•</span>
            <span>Average Attendance: {Math.round(studentData.reduce((sum, s) => sum + s.attendance, 0) / studentData.length)}%</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default StudentList;
