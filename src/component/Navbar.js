import React from "react";
import { Link, useHistory } from "react-router-dom";

const Navbar = () => {
  let history = useHistory();
  const Logout = () => {
    localStorage.removeItem('token');
    history.push("/login");
  };
  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark">
      <div className="container-fluid">
      <Link className="navbar-brand mx-2" to="/">
        iNotes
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
        <span className="navbar-toggler-icon"></span>
      </button>

      <div className="collapse navbar-collapse" id="navbarSupportedContent">
        <ul className="navbar-nav mr-auto">
          <li className="nav-item active">
            <Link className="nav-link" to="/">
              Home
            </Link>
          </li>
          <li className="nav-item">
            <Link className="nav-link" to="/About">
              About
            </Link>
          </li>
        </ul>

          </div>
      {!localStorage.getItem('token')?<form className="d-flex">
          <Link
            className="btn btn-outline-success mx-1"
            to="/Login"
            role="button"
            >
            Login
          </Link>
          <Link
            className="btn btn-outline-success mx-1"
            to="/signup"
            role="button"
            >
            Signup
          </Link>
        </form>:<button onClick={Logout} className="btn btn-outline-success mx-1">
          Logout
        </button>
      }
      </div>
    </nav>
  );
};
export default Navbar;
