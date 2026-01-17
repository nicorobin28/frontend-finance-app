const API_BASE_URL = "http://localhost:3000";
export const userRegister = async ({ email, password, name }) => {
  return await fetch(`${API_BASE_URL}/api/users`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ name, email, password }),
  });
};

export const userLogin = async ({ email, password }) => {
  return await fetch(`${API_BASE_URL}/api/users/login`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ email, password }),
  });
};

export const userLogout = async (token) => {
  return await fetch(`${API_BASE_URL}/api/users/logout`, {
    method: "DELETE",
    headers: {
      "Content-Type": "application/json",
      Authorization: token,
    },
  });
};

export const userUpdateProfile = async (token, { name }) => {
  return await fetch(`${API_BASE_URL}/api/users/current`, {
    method: "PATCH",
    headers: {
      "Content-Type": "application/json",
      Authorization: token,
    },
    body: JSON.stringify({ name }),
  });
};

export const userUpdatePassword = async (token, { password }) => {
  return await fetch(`${API_BASE_URL}/api/users/current`, {
    method: "PATCH",
    headers: {
      "Content-Type": "application/json",
      Authorization: token,
    },
    body: JSON.stringify({ password }),
  });
};

export const userDetail = async (token) => {
  return await fetch(`${API_BASE_URL}/api/users/current`, {
    method: "GET",
    headers: {
      Accept: "Application/json",
      Authorization: token,
    },
  });
};
