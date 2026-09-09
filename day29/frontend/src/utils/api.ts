const baseUrl = import.meta.env.VITE_BASE_URL;
export const apiRequest = async <T>(
  path: string,
  param?: T | undefined,
  data?: {
    method?: "GET" | "POST" | "PATCH";
    headers?: {
      "Content-Type": "application/json";
      Authorization?: string;
    };
    body?: string;
  },
) => {
  const url = new URL(`http://${baseUrl}/api/${path}`);

  if (param) {
    url.search = new URLSearchParams(param).toString();
  }

  return await fetch(url, data);
};
