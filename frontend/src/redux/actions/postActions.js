import api from "../../api";

export const POST_REQUEST = "POST_REQUEST";
export const POSTS_SUCCESS = "POSTS_SUCCESS";
export const POST_SUCCESS = "POST_SUCCESS";
export const POST_FAILURE = "POST_FAILURE";
export const AUTHORS_SUCCESS = "AUTHORS_SUCCESS";

const defaultListFilters = {
  author: "",
  search: "",
  order: "desc",
};

const buildPostsQuery = (filters) => {
  const params = new URLSearchParams();

  if (filters.author) {
    params.set("author", filters.author);
  }
  if (filters.search && filters.search.trim()) {
    params.set("search", filters.search.trim());
  }
  if (filters.order) {
    params.set("order", filters.order);
  }

  const queryString = params.toString();
  return queryString ? `?${queryString}` : "";
};

export const fetchAuthors = () => async (dispatch) => {
  try {
    const response = await api.get("/posts/authors/list");
    dispatch({ type: AUTHORS_SUCCESS, payload: response.data });
  } catch (error) {
    console.error(error.response?.data?.message || "Failed to fetch authors");
  }
};


export const fetchPosts =
  (filtersFromPage = {}) =>
  async (dispatch) => {
    dispatch({ type: POST_REQUEST });

    try {
      const filtersToSend = {
        ...defaultListFilters,
        ...filtersFromPage,
      };

      const query = buildPostsQuery(filtersToSend);
      const fullUrl = `/posts${query}`;
      const response = await api.get(fullUrl);
      const posts = response.data;

      dispatch({
        type: POSTS_SUCCESS,
        payload: posts,
        filters: filtersToSend,
      });
    } catch (error) {
      const errorMessage =
        error.response?.data?.message || "Failed to fetch posts";
      dispatch({
        type: POST_FAILURE,
        payload: errorMessage,
      });
    }
  };

export const fetchPostById = (id) => async (dispatch) => {
  dispatch({ type: POST_REQUEST });
  try {
    const response = await api.get(`/posts/${id}`);
    dispatch({ type: POST_SUCCESS, payload: response.data });
  } catch (error) {
    dispatch({
      type: POST_FAILURE,
      payload: error.response?.data?.message || "Failed to fetch post",
    });
  }
};

export const createPost = (data, navigate) => async (dispatch, getState) => {
  dispatch({ type: POST_REQUEST });
  try {
    await api.post("/posts", data);
    const { listFilters } = getState().post;
    dispatch(fetchPosts(listFilters));
    navigate("/");
  } catch (error) {
    dispatch({
      type: POST_FAILURE,
      payload: error.response?.data?.message || "Failed to create post",
    });
  }
};

export const updatePost = (id, data, navigate) => async (dispatch) => {
  dispatch({ type: POST_REQUEST });
  try {
    await api.put(`/posts/${id}`, data);
    dispatch(fetchPostById(id));
    navigate(`/posts/${id}`);
  } catch (error) {
    dispatch({
      type: POST_FAILURE,
      payload: error.response?.data?.message || "Failed to update post",
    });
  }
};

export const deletePost = (id, navigate) => async (dispatch, getState) => {
  dispatch({ type: POST_REQUEST });
  try {
    await api.delete(`/posts/${id}`);
    const { listFilters } = getState().post;
    dispatch(fetchPosts(listFilters));
    if (navigate) {
      navigate("/");
    }
  } catch (error) {
    dispatch({
      type: POST_FAILURE,
      payload: error.response?.data?.message || "Failed to delete post",
    });
  }
};
