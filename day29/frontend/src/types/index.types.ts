export interface Issue {
  id: string;
  title: string;
  tags: string[];
  createdAt: string;
  createdBy: string;
  priority: string;
  status: string;
  dueDate: string;
}

export interface Project {
  id: string;
  date: string;
  status: string;
  title: string;
  description: string;
  progress: string;
  tags: string[];
}

export interface FetchStatusObject<T> {
  isLoading: boolean;
  message: "Loading" | "Server Error. Please try again later" | "Success";
  data: T;
}

export interface LoginRequestBody {
  email: string;
  password: string;
}

export interface User {
  id: string;
  role: "USER" | "ADMIN";
}
