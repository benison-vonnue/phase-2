export interface Issue {
  id: string;
  title: string;
  tags: string[];
  time: string;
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
