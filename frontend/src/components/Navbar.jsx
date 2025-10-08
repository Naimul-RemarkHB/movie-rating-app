import React from "react";
import { Link } from "react-router-dom";

export default function App() {
  return (
    <nav
      className="navbar navbar-expand-lg navbar-light bg-light"
      style={{ padding: "1rem" }}
    >
      <Link
        to={"/"}
        style={{ textDecoration: "none" }}
        className="navbar-brand"
      >
        MOVIE World
      </Link>
      <button
        className="navbar-toggler"
        type="button"
        data-toggle="collapse"
        data-target="#navbarSupportedContent"
        aria-controls="navbarSupportedContent"
        aria-expanded="false"
        aria-label="Toggle navigation"
      >
        <span className="navbar-toggler-icon" />
      </button>

      <form className="form-inline my-2 my-lg-0">
        <input
          className="form-control mr-sm-2"
          type="search"
          placeholder="Search movies"
          aria-label="Search"
        />
      </form>

      <div className="collapse navbar-collapse" id="navbarSupportedContent">
        <ul className="navbar-nav ms-auto">
          <li className="nav-item active">
            <div className="nav-link">Get Pro</div>
          </li>
          <li className="nav-item active">
            <div className="nav-link">Movies</div>
          </li>
          <li className="nav-item active">
            <div className="nav-link">Watch-list</div>
          </li>

          <li className="nav-item dropdown">
            <button
              className="nav-link dropdown-toggle"
              id="navbarDropdown"
              data-toggle="dropdown"
              aria-haspopup="true"
              aria-expanded="false"
            >
              EN
            </button>
            <div className="dropdown-menu" aria-labelledby="navbarDropdown">
              <a className="dropdown-item" href="/">
                EN
              </a>
              <a className="dropdown-item" href="/">
                BN
              </a>
            </div>
          </li>
          <li className="nav-item">
            <a className="nav-link disabled" href="/">
              <i className="fa fa-user" />
            </a>
          </li>
        </ul>
      </div>
    </nav>
  );
}
