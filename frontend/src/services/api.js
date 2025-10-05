import axios from 'axios';

// Base URL for API calls
const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

// Create axios instance with default config
const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor to add auth token
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('authToken');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor for error handling
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      // Handle unauthorized access
      localStorage.removeItem('authToken');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

// Mock data for development
const mockData = {
  dashboardStats: {
    totalStudents: 156,
    averageAttendance: 88.5,
    predictedLowPerformers: 12,
    irregularAttendanceCount: 8,
    totalClasses: 24,
    attendanceRate: 92.3
  },
  
  attendanceTrends: {
    labels: ['Week 1', 'Week 2', 'Week 3', 'Week 4', 'Week 5', 'Week 6', 'Week 7', 'Week 8'],
    datasets: [
      {
        label: 'Average Attendance %',
        data: [85, 87, 82, 89, 91, 88, 86, 90],
        borderColor: 'rgb(59, 130, 246)',
        backgroundColor: 'rgba(59, 130, 246, 0.1)',
      }
    ]
  },
  
  students: [
    {
      id: 1,
      name: 'Alice Johnson',
      rollNo: 'CS001',
      email: 'alice.johnson@university.edu',
      attendance: 95,
      predictedPerformance: 'Excellent',
      status: 'Normal',
      lastSeen: '2 days ago',
      totalClasses: 24,
      attendedClasses: 23,
      performanceScore: 92
    },
    {
      id: 2,
      name: 'Bob Smith',
      rollNo: 'CS002',
      email: 'bob.smith@university.edu',
      attendance: 78,
      predictedPerformance: 'Good',
      status: 'Irregular',
      lastSeen: '1 week ago',
      totalClasses: 24,
      attendedClasses: 19,
      performanceScore: 78
    },
    {
      id: 3,
      name: 'Carol Davis',
      rollNo: 'CS003',
      email: 'carol.davis@university.edu',
      attendance: 92,
      predictedPerformance: 'Excellent',
      status: 'Normal',
      lastSeen: '1 day ago',
      totalClasses: 24,
      attendedClasses: 22,
      performanceScore: 89
    },
    {
      id: 4,
      name: 'David Wilson',
      rollNo: 'CS004',
      email: 'david.wilson@university.edu',
      attendance: 65,
      predictedPerformance: 'Poor',
      status: 'Irregular',
      lastSeen: '3 days ago',
      totalClasses: 24,
      attendedClasses: 16,
      performanceScore: 62
    },
    {
      id: 5,
      name: 'Emma Brown',
      rollNo: 'CS005',
      email: 'emma.brown@university.edu',
      attendance: 88,
      predictedPerformance: 'Good',
      status: 'Normal',
      lastSeen: '1 day ago',
      totalClasses: 24,
      attendedClasses: 21,
      performanceScore: 85
    },
    {
      id: 6,
      name: 'Frank Miller',
      rollNo: 'CS006',
      email: 'frank.miller@university.edu',
      attendance: 82,
      predictedPerformance: 'Good',
      status: 'Normal',
      lastSeen: '2 days ago',
      totalClasses: 24,
      attendedClasses: 20,
      performanceScore: 81
    },
    {
      id: 7,
      name: 'Grace Lee',
      rollNo: 'CS007',
      email: 'grace.lee@university.edu',
      attendance: 91,
      predictedPerformance: 'Excellent',
      status: 'Normal',
      lastSeen: '1 day ago',
      totalClasses: 24,
      attendedClasses: 22,
      performanceScore: 88
    },
    {
      id: 8,
      name: 'Henry Taylor',
      rollNo: 'CS008',
      email: 'henry.taylor@university.edu',
      attendance: 74,
      predictedPerformance: 'Average',
      status: 'Irregular',
      lastSeen: '4 days ago',
      totalClasses: 24,
      attendedClasses: 18,
      performanceScore: 74
    }
  ],
  
  alerts: [
    {
      id: 1,
      type: 'warning',
      title: 'Low Attendance Alert',
      message: '3 students have attendance below 70%',
      timestamp: '2024-01-15T10:30:00Z',
      severity: 'medium'
    },
    {
      id: 2,
      type: 'info',
      title: 'Performance Update',
      message: 'ML model has updated performance predictions for 5 students',
      timestamp: '2024-01-15T09:15:00Z',
      severity: 'low'
    },
    {
      id: 3,
      type: 'error',
      title: 'System Maintenance',
      message: 'Scheduled maintenance will occur tonight at 2 AM',
      timestamp: '2024-01-15T08:00:00Z',
      severity: 'high'
    }
  ]
};

// API Service Functions
export const apiService = {
  // Authentication
  async login(credentials) {
    try {
      // For demo purposes, return mock response
      if (process.env.NODE_ENV === 'development') {
        return {
          data: {
            token: 'mock-jwt-token',
            user: {
              id: 1,
              name: 'Dr. Smith',
              email: 'dr.smith@university.edu',
              role: 'faculty'
            }
          }
        };
      }
      
      const response = await api.post('/auth/login', credentials);
      return response;
    } catch (error) {
      throw error;
    }
  },

  async logout() {
    try {
      localStorage.removeItem('authToken');
      return { data: { message: 'Logged out successfully' } };
    } catch (error) {
      throw error;
    }
  },

  // Dashboard
  async getDashboardStats() {
    try {
      if (process.env.NODE_ENV === 'development') {
        return { data: mockData.dashboardStats };
      }
      
      const response = await api.get('/dashboard/stats');
      return response;
    } catch (error) {
      throw error;
    }
  },

  async getAttendanceTrends() {
    try {
      if (process.env.NODE_ENV === 'development') {
        return { data: mockData.attendanceTrends };
      }
      
      const response = await api.get('/dashboard/attendance-trends');
      return response;
    } catch (error) {
      throw error;
    }
  },

  // Students
  async getStudents(params = {}) {
    try {
      if (process.env.NODE_ENV === 'development') {
        let students = [...mockData.students];
        
        // Apply filters if provided
        if (params.status && params.status !== 'all') {
          students = students.filter(s => s.status === params.status);
        }
        
        if (params.sortBy) {
          students.sort((a, b) => {
            const aVal = a[params.sortBy];
            const bVal = b[params.sortBy];
            const order = params.sortOrder === 'asc' ? 1 : -1;
            return aVal > bVal ? order : -order;
          });
        }
        
        return { data: students };
      }
      
      const response = await api.get('/students', { params });
      return response;
    } catch (error) {
      throw error;
    }
  },

  async getStudentById(id) {
    try {
      if (process.env.NODE_ENV === 'development') {
        const student = mockData.students.find(s => s.id === parseInt(id));
        return { data: student };
      }
      
      const response = await api.get(`/students/${id}`);
      return response;
    } catch (error) {
      throw error;
    }
  },

  async updateStudent(id, data) {
    try {
      if (process.env.NODE_ENV === 'development') {
        return { data: { ...data, id } };
      }
      
      const response = await api.put(`/students/${id}`, data);
      return response;
    } catch (error) {
      throw error;
    }
  },

  // Attendance
  async getAttendanceRecords(params = {}) {
    try {
      if (process.env.NODE_ENV === 'development') {
        return { data: [] }; // Mock empty for now
      }
      
      const response = await api.get('/attendance', { params });
      return response;
    } catch (error) {
      throw error;
    }
  },

  async markAttendance(data) {
    try {
      if (process.env.NODE_ENV === 'development') {
        return { data: { message: 'Attendance marked successfully' } };
      }
      
      const response = await api.post('/attendance', data);
      return response;
    } catch (error) {
      throw error;
    }
  },

  // Alerts
  async getAlerts() {
    try {
      if (process.env.NODE_ENV === 'development') {
        return { data: mockData.alerts };
      }
      
      const response = await api.get('/alerts');
      return response;
    } catch (error) {
      throw error;
    }
  },

  async markAlertAsRead(id) {
    try {
      if (process.env.NODE_ENV === 'development') {
        return { data: { message: 'Alert marked as read' } };
      }
      
      const response = await api.put(`/alerts/${id}/read`);
      return response;
    } catch (error) {
      throw error;
    }
  }
};

export default api;
