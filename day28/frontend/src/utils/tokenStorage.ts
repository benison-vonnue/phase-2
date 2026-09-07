export function getToken() {
  if (!sessionStorage.getItem("token")) {
    const result = localStorage.getItem("token");
    return result ? JSON.parse(result) : null;
  }
  const result = sessionStorage.getItem("token");
  return result ? JSON.parse(result) : null;
}

export function setToken(value: string, rememberMe: boolean) {
  sessionStorage.setItem("token", JSON.stringify(value));
  if (rememberMe) {
    localStorage.setItem("token", JSON.stringify(value));
  }
}

export function removeToken() {
  sessionStorage.removeItem("token");
  localStorage.removeItem("token");
}
