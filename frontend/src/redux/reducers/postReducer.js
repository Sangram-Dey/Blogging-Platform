import {
  POST_REQUEST,
  POSTS_SUCCESS,
  POST_SUCCESS,
  POST_FAILURE,
  AUTHORS_SUCCESS,
} from "../actions/postActions";

const initialState = {
  loading: false,
  posts: [],
  authors: [],
  listFilters: {
    author: "",
    search: "",
    order: "desc",
  },
  selectedPost: null,
  error: null,
};

const postReducer = (state = initialState, action) => {
  switch (action.type) {
    case POST_REQUEST:
      return { ...state, loading: true, error: null };
    case POSTS_SUCCESS:
      return {
        ...state,
        loading: false,
        posts: action.payload,
        listFilters: action.filters || state.listFilters,
        error: null,
      };
    case AUTHORS_SUCCESS:
      return { ...state, authors: action.payload };
    case POST_SUCCESS:
      return { ...state, loading: false, selectedPost: action.payload, error: null };
    case POST_FAILURE:
      return { ...state, loading: false, error: action.payload };
    default:
      return state;
  }
};

export default postReducer;
