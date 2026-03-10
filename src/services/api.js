import axios from 'axios';

const API_BASE_URL = 'https://jsonplaceholder.typicode.com';

const apiClient = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

export const userService = {
  getUsers: async (page = 1, limit = 10) => {
    try {
      const response = await apiClient.get('/users');
      const start = (page - 1) * limit;
      const end = start + limit;
      return {
        data: response.data.slice(start, end),
        total: response.data.length,
        page,
        limit
      };
    } catch (error) {
      console.error('Error fetching users:', error);
      throw error;
    }
  },

  getUserById: async (id) => {
    try {
      const response = await apiClient.get(`/users/${id}`);
      return response.data;
    } catch (error) {
      console.error('Error fetching user:', error);
      throw error;
    }
  },

  searchUsers: async (query) => {
    try {
      const response = await apiClient.get('/users');
      return response.data.filter(user => 
        user.name.toLowerCase().includes(query.toLowerCase()) ||
        user.email.toLowerCase().includes(query.toLowerCase())
      );
    } catch (error) {
      console.error('Error searching users:', error);
      throw error;
    }
  }
};

export const analyticsService = {
  getMetrics: () => {
    return {
      totalUsers: 12543,
      revenue: 45231,
      orders: 3456,
      activeSessions: 892
    };
  },

  getRevenueData: () => {
    return [
      { month: 'Jan', revenue: 4000 },
      { month: 'Feb', revenue: 3000 },
      { month: 'Mar', revenue: 5000 },
      { month: 'Apr', revenue: 4500 },
      { month: 'May', revenue: 6000 },
      { month: 'Jun', revenue: 5500 },
    ];
  },

  getUserGrowthData: () => {
    return [
      { month: 'Jan', users: 400 },
      { month: 'Feb', users: 600 },
      { month: 'Mar', users: 800 },
      { month: 'Apr', users: 1000 },
      { month: 'May', users: 1200 },
      { month: 'Jun', users: 1400 },
    ];
  }
};

export default apiClient;
