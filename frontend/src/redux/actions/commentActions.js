import api from "../../api";

export const COMMENT_REQUEST = "COMMENT_REQUEST";
export const COMMENTS_SUCCESS = "COMMENTS_SUCCESS";
export const COMMENT_FAILURE = "COMMENT_FAILURE";

export const fetchCommentsByPost = (postId) => async (dispatch) => {
  dispatch({ type: COMMENT_REQUEST });
  try {
    const response = await api.get(`/comments/post/${postId}`);
    dispatch({ type: COMMENTS_SUCCESS, payload: response.data });
  } catch (error) {
    dispatch({
      type: COMMENT_FAILURE,
      payload: error.response?.data?.message || "Failed to fetch comments",
    });
  }
};

export const addComment = (data, postId) => async (dispatch) => {
  dispatch({ type: COMMENT_REQUEST });
  try {
    await api.post("/comments", data);
    dispatch(fetchCommentsByPost(postId));
  } catch (error) {
    dispatch({
      type: COMMENT_FAILURE,
      payload: error.response?.data?.message || "Failed to add comment",
    });
  }
};

export const updateComment = (id, content, postId) => async (dispatch) => {
  dispatch({ type: COMMENT_REQUEST });
  try {
    await api.put(`/comments/${id}`, { content });
    dispatch(fetchCommentsByPost(postId));
  } catch (error) {
    dispatch({
      type: COMMENT_FAILURE,
      payload: error.response?.data?.message || "Failed to update comment",
    });
  }
};

export const deleteComment = (id, postId) => async (dispatch) => {
  dispatch({ type: COMMENT_REQUEST });
  try {
    await api.delete(`/comments/${id}`);
    dispatch(fetchCommentsByPost(postId));
  } catch (error) {
    dispatch({
      type: COMMENT_FAILURE,
      payload: error.response?.data?.message || "Failed to delete comment",
    });
  }
};
