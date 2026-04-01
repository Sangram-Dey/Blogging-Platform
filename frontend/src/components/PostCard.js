import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { deletePost } from "../redux/actions/postActions";
import styles from "./PostCard.module.css";

const PostCard = ({ post }) => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { user } = useSelector((state) => state.auth);

  const canModify =
    user && (user.id === post.author?._id || user.role === "admin");

  return (
    <div className={styles.card}>
      <h3 className={styles.title}>{post.title}</h3>
      <p className={styles.excerpt}>{post.content.slice(0, 140)}...</p>
      <p className={styles.muted}>By: {post.author?.name || "Unknown"}</p>
      <Link className={styles.readMore} to={`/posts/${post._id}`}>
        Read more
      </Link>
      {canModify && (
        <div className={styles.actions}>
          <button type="button" className={styles.btn} onClick={() => navigate(`/edit-post/${post._id}`)}>
            Edit
          </button>
          <button type="button" className={styles.btnDanger} onClick={() => dispatch(deletePost(post._id))}>
            Delete
          </button>
        </div>
      )}
    </div>
  );
};

export default PostCard;
