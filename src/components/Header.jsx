import React from "react";
import "./Header.css";
import { Link } from "react-router";

function Header() {
  return (
    <div className="header-container">
      <p className="header-title">#todo</p>
      <div className="header-nav-container">
        <div className="nav-element">
          <Link className="link-element" to={""}>
            <p>All</p>
          </Link>
          <div></div>
        </div>

        <div className="nav-element">
          <Link className="link-element" to={"/active"}>
            <p>Active</p>
          </Link>
          <div></div>
        </div>

        <div className="nav-element">
          <Link className="link-element" to={"/completed"}>
            <p>Completed</p>
          </Link>
          <div></div>
        </div>
      </div>
    </div>
  );
}

export default Header;
