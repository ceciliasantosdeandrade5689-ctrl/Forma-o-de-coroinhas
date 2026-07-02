import axios, { AxiosInstance } from 'axios';

const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:3001';

class ApiService {
  private api: AxiosInstance;

  constructor() {
    this.api = axios.create({
      baseURL: API_URL,
      timeout: parseInt(process.env.REACT_APP_API_TIMEOUT || '30000'),
      headers: {
        'Content-Type': 'application/json',
      },
    });
  }

  // Auth
  async login(email: string, password: string) {
    return this.api.post('/api/auth/login', { email, password });
  }

  async signup(name: string, email: string, password: string) {
    return this.api.post('/api/auth/signup', { name, email, password });
  }

  async resetPassword(email: string) {
    return this.api.post('/api/auth/reset-password', { email });
  }

  // Modules
  async getModules() {
    return this.api.get('/api/modules');
  }

  async getModule(id: string) {
    return this.api.get(`/api/modules/${id}`);
  }

  // Progress
  async getUserProgress(userId: string) {
    return this.api.get(`/api/progress/${userId}`);
  }

  async updateModuleProgress(userId: string, moduleId: string, score: number) {
    return this.api.post('/api/progress', {
      userId,
      moduleId,
      score,
      completed: score >= 70,
    });
  }

  // Certificates
  async generateCertificate(userId: string) {
    return this.api.post('/api/certificates/generate', { userId });
  }

  async getUserCertificates(userId: string) {
    return this.api.get(`/api/certificates/${userId}`);
  }

  // User
  async getUserProfile(userId: string) {
    return this.api.get(`/api/users/${userId}`);
  }

  async updateUserProfile(userId: string, data: any) {
    return this.api.put(`/api/users/${userId}`, data);
  }
}

export default new ApiService();
