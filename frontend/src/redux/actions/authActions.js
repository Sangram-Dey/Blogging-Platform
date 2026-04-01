import api from "../../api";

export const AUTH_REQUEST = "AUTH_REQUEST";
export const AUTH_SUCCESS = "AUTH_SUCCESS";
export const AUTH_FAILURE = "AUTH_FAILURE";
export const LOGOUT = "LOGOUT";

export const loadUserFromStorage = () => (dispatch) => {
  const token = localStorage.getItem("token");
  const userRaw = localStorage.getItem("user");
  if (token && userRaw) {
    dispatch({
      type: AUTH_SUCCESS,
      payload: { token, user: JSON.parse(userRaw) },
    });
  }
};

export const register = (data) => async (dispatch) => {
  dispatch({ type: AUTH_REQUEST });
  try {
    const response = await api.post("/auth/register", data);
    localStorage.setItem("token", response.data.token);
    localStorage.setItem("user", JSON.stringify(response.data.user));
    dispatch({ type: AUTH_SUCCESS, payload: response.data });
  } catch (error) {
    dispatch({
      type: AUTH_FAILURE,
      payload: error.response?.data?.message || "Registration failed",
    });
  }
};

export const login = (data) => async (dispatch) => {
  dispatch({ type: AUTH_REQUEST });
  try {
    const response = await api.post("/auth/login", data);
    localStorage.setItem("token", response.data.token);
    localStorage.setItem("user", JSON.stringify(response.data.user));
    dispatch({ type: AUTH_SUCCESS, payload: response.data });
  } catch (error) {
    dispatch({
      type: AUTH_FAILURE,
      payload: error.response?.data?.message || "Login failed",
    });
  }
};

export const logout = () => (dispatch) => {
  localStorage.removeItem("token");
  localStorage.removeItem("user");
  dispatch({ type: LOGOUT });
};
