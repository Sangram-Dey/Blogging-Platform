import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchAuthors, fetchPosts } from "../redux/actions/postActions";
import PostCard from "../components/PostCard";
import styles from "./Home.module.css";

const SORT_OPTIONS = [
  { label: "New First", order: "desc" },
  { label: "Old First", order: "asc" },
];

const Home = () => {
  const dispatch = useDispatch();
  const { posts, loading, error, authors } = useSelector((state) => state.post);
  const [author, setAuthor] = useState("");
  const [searchInput, setSearchInput] = useState("");
  const [search, setSearch] = useState("");
  const [order, setOrder] = useState("desc");

  useEffect(() => {
    dispatch(fetchAuthors());
  }, [dispatch]);

  useEffect(() => {
    const t = setTimeout(() => setSearch(searchInput), 400);
    return () => clearTimeout(t);
  }, [searchInput]);

  useEffect(() => {
    dispatch(fetchPosts({ author, search, order }));
  }, [dispatch, author, search, order]);

  return (
    <div className={styles.container}>
      <h2>Posts</h2>
      <div className={styles.card}>
        <label htmlFor="search">Search by title</label>
        <input
          id="search"
          className={styles.field}
          type="text"
          placeholder="Type to search..."
          value={searchInput}
          onChange={(e) => setSearchInput(e.target.value)}
        />
        <label htmlFor="authorFilter">Author</label>
        <select
          id="authorFilter"
          className={styles.field}
          value={author}
          onChange={(e) => setAuthor(e.target.value)}
        >
          <option value="">All authors</option>
          {authors.map((u) => (
            <option key={u._id} value={u._id}>
              {u.name}
            </option>
          ))}
        </select>
        <label htmlFor="sort">Sort</label>
        <select id="sort" className={styles.field} value={order} onChange={(e) => setOrder(e.target.value)}>
          {SORT_OPTIONS.map((opt) => (
            <option key={opt.order} value={opt.order}>
              {opt.label}
            </option>
          ))}
        </select>
      </div>
      {loading && <p>Loading posts...</p>}
      {error && <p className={styles.error}>{error}</p>}
      {!loading && posts.length === 0 && <p>No posts match your filters.</p>}
      {posts.map((post) => (
        <PostCard key={post._id} post={post} />
      ))}
    </div>
  );
};

export default Home;
