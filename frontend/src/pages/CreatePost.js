import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate, useParams } from "react-router-dom";
import { createPost, fetchPostById, updatePost } from "../redux/actions/postActions";
import styles from "./CreatePost.module.css";

const CreatePost = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { id } = useParams();
  const isEdit = Boolean(id);
  const { selectedPost, loading, error } = useSelector((state) => state.post);
  const [formData, setFormData] = useState({ title: "", content: "" });

  useEffect(() => {
    if (isEdit) {
      dispatch(fetchPostById(id));
    }
  }, [dispatch, id, isEdit]);

  useEffect(() => {
    if (isEdit && selectedPost && selectedPost._id === id) {
      setFormData({ title: selectedPost.title, content: selectedPost.content });
    }
  }, [isEdit, selectedPost, id]);

  const handleChange = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (isEdit) {
      dispatch(updatePost(id, formData, navigate));
      return;
    }
    dispatch(createPost(formData, navigate));
  };

  return (
    <div className={styles.container}>
      <div className={styles.card}>
        <h2>{isEdit ? "Edit Post" : "Create Post"}</h2>
        {error && <p className={styles.error}>{error}</p>}
        <form onSubmit={handleSubmit}>
          <input
            className={styles.field}
            type="text"
            name="title"
            placeholder="Title"
            value={formData.title}
            onChange={handleChange}
          />
          <textarea
            className={styles.field}
            rows={8}
            name="content"
            placeholder="Content"
            value={formData.content}
            onChange={handleChange}
          />
          <button className={styles.btn} type="submit" disabled={loading}>
            {loading ? "Saving..." : isEdit ? "Update Post" : "Create Post"}
          </button>
        </form>
      </div>
    </div>
  );
};

export default CreatePost;
