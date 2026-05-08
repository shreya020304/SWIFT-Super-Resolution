import React from "react";

import { motion } from "framer-motion";

import { Link, useLocation } from "react-router-dom";

import "./nav.css";

function NavBar() {

  const location = useLocation();

  return (

    <motion.nav
      className="navbar"

      initial={{ y: -80, opacity: 0 }}

      animate={{ y: 0, opacity: 1 }}

      transition={{ duration: 0.8 }}
    >

      {/* LEFT SIDE */}

      <div className="navbar-left">

        <Link to="/" className="logo">

          SWIFT

        </Link>

      </div>


      {/* RIGHT SIDE */}

      <div className="navbar-right">

        <ul className="nav-links">

          <li>

            <Link
              to="/"
              className={
                location.pathname === "/"
                  ? "active-link"
                  : ""
              }
            >

              Home

            </Link>

          </li>

          <li>

            <Link
              to="/about"
              className={
                location.pathname === "/about"
                  ? "active-link"
                  : ""
              }
            >

              About

            </Link>

          </li>

        </ul>

      </div>

    </motion.nav>

  );

}

export default NavBar;