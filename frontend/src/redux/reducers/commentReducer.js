import {
  COMMENT_REQUEST,
  COMMENTS_SUCCESS,
  COMMENT_FAILURE,
} from "../actions/commentActions";

const initialState = {
  loading: false,
  comments: [],
  error: null,
};

const commentReducer = (state = initialState, action) => {
  switch (action.type) {
    case COMMENT_REQUEST:
      return { ...state, loading: true, error: null };
    case COMMENTS_SUCCESS:
      return { ...state, loading: false, comments: action.payload, error: null };
    case COMMENT_FAILURE:
      return { ...state, loading: false, error: action.payload };
    default:
      return state;
  }
};

export default commentReducer;
