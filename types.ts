
export interface Category {
  _id: string;
  name: string;
  slug?: string;
  createdAt?: string;
}

export interface Article {
  _id: string;
  title: string;
  content: string;
  category: string | Category;
  author: string;
  image?: string;
  createdAt: string;
}

export interface AuthResponse {
  token: string;
  user: {
    id: string;
    username: string;
  };
}

export interface ApiResponse<T> {
  data: T;
  message?: string;
  success: boolean;
}
