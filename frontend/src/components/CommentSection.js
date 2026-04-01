import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  addComment,
  deleteComment,
  fetchCommentsByPost,
  updateComment,
} from "../redux/actions/commentActions";
import styles from "./CommentSection.module.css";

const CommentSection = ({ postId }) => {
  const dispatch = useDispatch();
  const { comments, loading, error } = useSelector((state) => state.comment);
  const { user } = useSelector((state) => state.auth);
  const [content, setContent] = useState("");
  const [editingId, setEditingId] = useState(null);
  const [editText, setEditText] = useState("");

  useEffect(() => {
    dispatch(fetchCommentsByPost(postId));
  }, [dispatch, postId]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!content.trim()) return;
    dispatch(addComment({ content, postId }, postId));
    setContent("");
  };

  const startEdit = (comment) => {
    setEditingId(comment._id);
    setEditText(comment.content);
  };

  const cancelEdit = () => {
    setEditingId(null);
    setEditText("");
  };

  const saveEdit = (commentId) => {
    if (!editText.trim()) return;
    dispatch(updateComment(commentId, editText.trim(), postId));
    setEditingId(null);
    setEditText("");
  };

  return (
    <div className={styles.card}>
      <h4 className={styles.heading}>Comments</h4>
      {user && (
        <form className={styles.form} onSubmit={handleSubmit}>
          <textarea
            className={styles.field}
            rows={3}
            value={content}
            onChange={(e) => setContent(e.target.value)}
            placeholder="Write a comment"
          />
          <button type="submit" className={styles.btn}>
            Add Comment
          </button>
        </form>
      )}
      {error && <p className={styles.error}>{error}</p>}
      {loading && <p className={styles.muted}>Loading comments...</p>}
      <ul className={styles.list}>
        {comments.map((comment) => {
          const authorId = comment.userId?._id ?? comment.userId;
          const canModify =
            user &&
            (String(user.id) === String(authorId) || user.role === "admin");
          const isEditing = editingId === comment._id;

          return (
            <li key={comment._id} className={styles.item}>
              {isEditing ? (
                <>
                  <textarea
                    className={`${styles.field} ${styles.editArea}`}
                    rows={3}
                    value={editText}
                    onChange={(e) => setEditText(e.target.value)}
                  />
                  <div className={styles.actions}>
                    <button type="button" className={styles.btn} onClick={() => saveEdit(comment._id)}>
                      Save
                    </button>
                    <button type="button" className={styles.btnSecondary} onClick={cancelEdit}>
                      Cancel
                    </button>
                  </div>
                </>
              ) : (
                <>
                  <p className={styles.body}>{comment.content}</p>
                  <p className={`${styles.muted} ${styles.meta}`}>
                    By {comment.userId?.name || "Unknown"}
                  </p>
                  {canModify && (
                    <div className={styles.actions}>
                      <button type="button" className={styles.btnSecondary} onClick={() => startEdit(comment)}>
                        Edit
                      </button>
                      <button
                        type="button"
                        className={styles.btnDanger}
                        onClick={() => dispatch(deleteComment(comment._id, postId))}
                      >
                        Delete
                      </button>
                    </div>
                  )}
                </>
              )}
            </li>
          );
        })}
      </ul>
      {!loading && comments.length === 0 && (
        <p className={styles.empty}>No comments yet.</p>
      )}
    </div>
  );
};

export default CommentSection;
