import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link, useNavigate, useParams } from "react-router-dom";
import CommentSection from "../components/CommentSection";
import { deletePost, fetchPostById } from "../redux/actions/postActions";
import styles from "./PostDetails.module.css";

const PostDetails = () => {
  const { id } = useParams();
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { selectedPost, loading, error } = useSelector((state) => state.post);
  const { user } = useSelector((state) => state.auth);

  useEffect(() => {
    dispatch(fetchPostById(id));
  }, [dispatch, id]);

  if (loading || !selectedPost) {
    return (
      <div className={styles.container}>
        <p>Loading post...</p>
      </div>
    );
  }

  const canModify =
    user && (user.id === selectedPost.author?._id || user.role === "admin");

  return (
    <div className={styles.container}>
      {error && <p className={styles.error}>{error}</p>}
      <div className={styles.card}>
        <h2>{selectedPost.title}</h2>
        <p className={styles.content}>{selectedPost.content}</p>
        <p className={styles.muted}>By: {selectedPost.author?.name || "Unknown"}</p>
        {canModify && (
          <div className={styles.actions}>
            <Link className={`${styles.linkBtn} ${styles.btn}`} to={`/edit-post/${selectedPost._id}`}>
              Edit Post
            </Link>
            <button
              type="button"
              className={styles.btnDanger}
              onClick={() => dispatch(deletePost(selectedPost._id, navigate))}
            >
              Delete Post
            </button>
          </div>
        )}
      </div>
      <CommentSection postId={id} />
    </div>
  );
};

export default PostDetails;
