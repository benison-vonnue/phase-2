const baseUrl = import.meta.env.VITE_BASE_URL;
export const apiRequest = async (path: string) => {
  return await fetch(`http://${baseUrl}/api/${path}`);
};
