const API_BASE_URL = `${import.meta.env.VITE_SUPABASE_URL}/functions/v1/users-api`;

export interface User {
  id: string;
  name: string;
  email: string;
  phone: string;
  company: string;
  street: string;
  city: string;
  zipcode: string;
  lat?: number | null;
  lng?: number | null;
  created_at: string;
  updated_at: string;
}

export interface CreateUserData {
  name: string;
  email: string;
  phone: string;
  company: string;
  street: string;
  city: string;
  zipcode: string;
  lat?: string;
  lng?: string;
}

export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: string;
  errors?: string[];
  message?: string;
}

const getHeaders = () => ({
  'Content-Type': 'application/json',
  'Authorization': `Bearer ${import.meta.env.VITE_SUPABASE_ANON_KEY}`,
});

export const api = {
  async getAllUsers(): Promise<User[]> {
    const response = await fetch(`${API_BASE_URL}/users`, {
      headers: getHeaders(),
    });
    const result: ApiResponse<User[]> = await response.json();
    if (!result.success || !result.data) {
      throw new Error(result.error || 'Failed to fetch users');
    }
    return result.data;
  },

  async getUserById(id: string): Promise<User> {
    const response = await fetch(`${API_BASE_URL}/users/${id}`, {
      headers: getHeaders(),
    });
    const result: ApiResponse<User> = await response.json();
    if (!result.success || !result.data) {
      throw new Error(result.error || 'Failed to fetch user');
    }
    return result.data;
  },

  async createUser(userData: CreateUserData): Promise<User> {
    const response = await fetch(`${API_BASE_URL}/users`, {
      method: 'POST',
      headers: getHeaders(),
      body: JSON.stringify(userData),
    });
    const result: ApiResponse<User> = await response.json();
    if (!result.success) {
      if (result.errors && result.errors.length > 0) {
        throw new Error(result.errors.join(', '));
      }
      throw new Error(result.error || 'Failed to create user');
    }
    return result.data!;
  },

  async updateUser(id: string, userData: CreateUserData): Promise<User> {
    const response = await fetch(`${API_BASE_URL}/users/${id}`, {
      method: 'PUT',
      headers: getHeaders(),
      body: JSON.stringify(userData),
    });
    const result: ApiResponse<User> = await response.json();
    if (!result.success) {
      if (result.errors && result.errors.length > 0) {
        throw new Error(result.errors.join(', '));
      }
      throw new Error(result.error || 'Failed to update user');
    }
    return result.data!;
  },

  async deleteUser(id: string): Promise<void> {
    const response = await fetch(`${API_BASE_URL}/users/${id}`, {
      method: 'DELETE',
      headers: getHeaders(),
    });
    const result: ApiResponse<void> = await response.json();
    if (!result.success) {
      throw new Error(result.error || 'Failed to delete user');
    }
  },
};
