import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { logout } from "../redux/actions/authActions";
import styles from "./Navbar.module.css";

const Navbar = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { user } = useSelector((state) => state.auth);

  const handleLogout = () => {
    dispatch(logout());
    navigate("/login");
  };

  return (
    <header className={styles.navbar}>
      <div className={styles.inner}>
        <Link className={styles.brand} to="/">
          Blog Platform
        </Link>
        <nav className={styles.links} aria-label="Main">
          {user ? (
            <>
              <Link to="/create-post">Create Post</Link>
              <span className={styles.user}>Hi, {user.name}</span>
              <button type="button" className={styles.logout} onClick={handleLogout}>
                Logout
              </button>
            </>
          ) : (
            <>
              <Link to="/login">Login</Link>
              <Link to="/register">Register</Link>
            </>
          )}
        </nav>
      </div>
    </header>
  );
};

export default Navbar;
