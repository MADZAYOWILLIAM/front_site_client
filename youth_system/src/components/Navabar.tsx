import { NavLink } from "react-router-dom";
import './App.css';

export default function Navbar({ onSearchOpen }) {
  return (
    <nav className="navbar navbar-expand-lg navbar-light fixed-top">
      <div className="container">
        <NavLink className="navbar-brand d-flex align-items-center gap-2" to="/">
          <img src="/logo.svg" alt="Logo" className="navbar-logo" />
          <span className="d-none d-md-inline">Empoweredge Club</span>
        </NavLink>
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNav"
          aria-controls="navbarNav"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon" />
        </button>
        <div className="collapse navbar-collapse" id="navbarNav">
          <ul className="navbar-nav me-auto">
            <li className="nav-item">
              <NavLink className="nav-link" to="/">
                Home
              </NavLink>
            </li>
            <li className="nav-item">
              <NavLink className="nav-link" to="/events">
                Events
              </NavLink>
            </li>
            <li className="nav-item dropdown">
              <button
                className="nav-link dropdown-toggle btn btn-link"
                id="aboutDropdown"
                role="button"
                data-bs-toggle="dropdown"
                aria-expanded="false"
                type="button"
              >
                About
              </button>
              <ul className="dropdown-menu" aria-labelledby="aboutDropdown">
                <li>
                  <NavLink className="dropdown-item" to="/blog">
                    Blog
                  </NavLink>
                </li>
                <li>
                  <NavLink className="dropdown-item" to="/about">
                    Company
                  </NavLink>
                </li>
              </ul>
            </li>
          </ul>
          <ul className="navbar-nav">
            <li className="nav-item">
              <NavLink className="nav-link" to="/dashboard">
                Dashboard
              </NavLink>
            </li>
            <li className="nav-item">
              <NavLink className="nav-link" to="/login">
                Login
              </NavLink>
            </li>
            <li className="nav-item ms-2">
              <NavLink
                className="btn btn-primary rounded-pill text-white d-flex align-items-center gap-1"
                to="/donate"
              >
                <i className="bi bi-heart-fill" />
                <span>Donate</span>
              </NavLink>
            </li>
          </ul>
          <button
            className="btn btn-link text-secondary ms-2 ms-lg-3"
            type="button"
            aria-label="Open search"
            title="Search"
            onClick={onSearchOpen}
          >
            <i className="bi bi-search" style={{ fontSize: "1.25rem" }} />
          </button>
        </div>
      </div>
    </nav>
  );
}

import { NavLink } from "react-router-dom";

export default function Navbar({ onSearchOpen }) {
  return (
    <nav className="navbar navbar-expand-lg navbar-light fixed-top">
      <div className="container">
        <NavLink className="navbar-brand d-flex align-items-center gap-2" to="/">
          <img src="/logo.svg" alt="Logo" className="navbar-logo" />
          <span className="d-none d-md-inline">Empoweredge Club</span>
        </NavLink>
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNav"
          aria-controls="navbarNav"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon" />
        </button>
        <div className="collapse navbar-collapse" id="navbarNav">
          <ul className="navbar-nav me-auto">
            <li className="nav-item">
              <NavLink className="nav-link" to="/">
                Home
              </NavLink>
            </li>
            <li className="nav-item">
              <NavLink className="nav-link" to="/programs">
                Programs
              </NavLink>
            </li>
            <li className="nav-item">
              <NavLink className="nav-link" to="/events">
                Events
              </NavLink>
            </li>
            <li className="nav-item dropdown">
              <button
                className="nav-link dropdown-toggle btn btn-link"
                id="aboutDropdown"
                role="button"
                data-bs-toggle="dropdown"
                aria-expanded="false"
                type="button"
              >
                About
              </button>
              <ul className="dropdown-menu" aria-labelledby="aboutDropdown">
                <li>
                  <NavLink className="dropdown-item" to="/blog">
                    Blog
                  </NavLink>
                </li>
                <li>
                  <NavLink className="dropdown-item" to="/about">
                    Company
                  </NavLink>
                </li>
              </ul>
            </li>
          </ul>
          <ul className="navbar-nav">
            <li className="nav-item">
              <NavLink className="nav-link" to="/dashboard">
                Dashboard
              </NavLink>
            </li>
            <li className="nav-item">
              <NavLink className="nav-link" to="/login">
                Login
              </NavLink>
            </li>
            <li className="nav-item ms-2">
              <NavLink
                className="btn btn-primary rounded-pill text-white d-flex align-items-center gap-1"
                to="/donate"
              >
                <i className="bi bi-heart-fill" />
                <span>Donate</span>
              </NavLink>
            </li>
          </ul>
          <button
            className="btn btn-link text-secondary ms-2 ms-lg-3"
            type="button"
            aria-label="Open search"
            title="Search"
            onClick={onSearchOpen}
          >
            <i className="bi bi-search" style={{ fontSize: "1.25rem" }} />
          </button>
        </div>
      </div>
    </nav>
  );
}

import { NavLink } from "react-router-dom";

export default function Navbar({ onSearchOpen }) {
  return (
    <nav className="navbar navbar-expand-lg navbar-light fixed-top">
      <div className="container">
        <NavLink className="navbar-brand d-flex align-items-center gap-2" to="/">
          <img src="/logo.svg" alt="Logo" className="navbar-logo" />
          <span className="d-none d-md-inline">Empoweredge Club</span>
        </NavLink>
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNav"
          aria-controls="navbarNav"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon" />
        </button>
        <div className="collapse navbar-collapse" id="navbarNav">
          <ul className="navbar-nav me-auto">
            <li className="nav-item">
              <NavLink className="nav-link" to="/">
                Home
              </NavLink>
            </li>
            <li className="nav-item">
              <NavLink className="nav-link" to="/programs">
                Programs
              </NavLink>
            </li>
            <li className="nav-item">
              <NavLink className="nav-link" to="/events">
                Events
              </NavLink>
            </li>
            <li className="nav-item dropdown">
              <button
                className="nav-link dropdown-toggle btn btn-link"
                id="aboutDropdown"
                role="button"
                data-bs-toggle="dropdown"
                aria-expanded="false"
                type="button"
              >
                About
              </button>
              <ul className="dropdown-menu" aria-labelledby="aboutDropdown">
                <li>
                  <NavLink className="dropdown-item" to="/blog">
                    Blog
                  </NavLink>
                </li>
                <li>
                  <NavLink className="dropdown-item" to="/about">
                    Company
                  </NavLink>
                </li>
              </ul>
            </li>
          </ul>
          <ul className="navbar-nav">
            <li className="nav-item">
              <NavLink className="nav-link" to="/dashboard">
                Dashboard
              </NavLink>
            </li>
            <li className="nav-item">
              <NavLink className="nav-link" to="/login">
                Login
              </NavLink>
            </li>
            <li className="nav-item ms-2">
              <NavLink
                className="btn btn-primary rounded-pill text-white d-flex align-items-center gap-1"
                to="/donate"
              >
                <i className="bi bi-heart-fill" />
                <span>Donate</span>
              </NavLink>
            </li>
          </ul>
          <button
            className="btn btn-link text-secondary ms-2 ms-lg-3"
            type="button"
            aria-label="Open search"
            title="Search"
            onClick={onSearchOpen}
          >
            <i className="bi bi-search" style={{ fontSize: "1.25rem" }} />
          </button>
        </div>
      </div>
    </nav>
  );
}

import { NavLink } from "react-router-dom";

export default function Navbar({ onSearchOpen }) {
  return (
    <nav className="navbar navbar-expand-lg navbar-light fixed-top">
      <div className="container">
        <NavLink className="navbar-brand d-flex align-items-center gap-2" to="/">
          <img src="/logo.svg" alt="Logo" className="navbar-logo" />
          <span className="d-none d-md-inline">Empoweredge Club</span>
        </NavLink>
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNav"
          aria-controls="navbarNav"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon" />
        </button>
        <div className="collapse navbar-collapse" id="navbarNav">
          <ul className="navbar-nav me-auto">
            <li className="nav-item">
              <NavLink className="nav-link" to="/">
                Home
              </NavLink>
            </li>
            <li className="nav-item">
              <NavLink className="nav-link" to="/programs">
                Programs
              </NavLink>
            </li>
            <li className="nav-item">
              <NavLink className="nav-link" to="/events">
                Events
              </NavLink>
            </li>
            <li className="nav-item dropdown">
              <button
                className="nav-link dropdown-toggle btn btn-link"
                id="aboutDropdown"
                role="button"
                data-bs-toggle="dropdown"
                aria-expanded="false"
                type="button"
              >
                About
              </button>
              <ul className="dropdown-menu" aria-labelledby="aboutDropdown">
                <li>
                  <NavLink className="dropdown-item" to="/blog">
                    Blog
                  </NavLink>
                </li>
                <li>
                  <NavLink className="dropdown-item" to="/about">
                    Company
                  </NavLink>
                </li>
              </ul>
            </li>
          </ul>
          <ul className="navbar-nav">
            <li className="nav-item">
              <NavLink className="nav-link" to="/dashboard">
                Dashboard
              </NavLink>
            </li>
            <li className="nav-item">
              <NavLink className="nav-link" to="/login">
                Login
              </NavLink>
            </li>
            <li className="nav-item ms-2">
              <NavLink
                className="btn btn-primary rounded-pill text-white d-flex align-items-center gap-1"
                to="/donate"
              >
                <i className="bi bi-heart-fill" />
                <span>Donate</span>
              </NavLink>
            </li>
          </ul>
          <button
            className="btn btn-link text-secondary ms-2 ms-lg-3"
            type="button"
            aria-label="Open search"
            title="Search"
            onClick={onSearchOpen}
          >
            <i className="bi bi-search" style={{ fontSize: "1.25rem" }} />
          </button>
        </div>
      </div>
    </nav>
  );
}

import { NavLink } from "react-router-dom";

export default function Navbar({ onSearchOpen }) {
  return (
    <nav className="navbar navbar-expand-lg navbar-light fixed-top">
      <div className="container">
        <NavLink className="navbar-brand d-flex align-items-center gap-2" to="/">
          <img src="/logo.svg" alt="Logo" className="navbar-logo" />
          <span className="d-none d-md-inline">Empoweredge Club</span>
        </NavLink>
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNav"
          aria-controls="navbarNav"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon" />
        </button>
        <div className="collapse navbar-collapse" id="navbarNav">
          <ul className="navbar-nav me-auto">
            <li className="nav-item">
              <NavLink className="nav-link" to="/">
                Home
              </NavLink>
            </li>
            <li className="nav-item">
              <NavLink className="nav-link" to="/programs">
                Programs
              </NavLink>
            </li>
            <li className="nav-item">
              <NavLink className="nav-link" to="/events">
                Events
              </NavLink>
            </li>
            <li className="nav-item dropdown">
              <button
                className="nav-link dropdown-toggle btn btn-link"
                id="aboutDropdown"
                role="button"
                data-bs-toggle="dropdown"
                aria-expanded="false"
                type="button"
              >
                About
              </button>
              <ul className="dropdown-menu" aria-labelledby="aboutDropdown">
                <li>
                  <NavLink className="dropdown-item" to="/blog">
                    Blog
                  </NavLink>
                </li>
                <li>
                  <NavLink className="dropdown-item" to="/about">
                    Company
                  </NavLink>
                </li>
              </ul>
            </li>
          </ul>
          <ul className="navbar-nav">
            <li className="nav-item">
              <NavLink className="nav-link" to="/dashboard">
                Dashboard
              </NavLink>
            </li>
            <li className="nav-item">
              <NavLink className="nav-link" to="/login">
                Login
              </NavLink>
            </li>
            <li className="nav-item ms-2">
              <NavLink
                className="btn btn-primary rounded-pill text-white d-flex align-items-center gap-1"
                to="/donate"
              >
                <i className="bi bi-heart-fill" />
                <span>Donate</span>
              </NavLink>
            </li>
          </ul>
          <button
            className="btn btn-link text-secondary ms-2 ms-lg-3"
            type="button"
            aria-label="Open search"
            title="Search"
            onClick={onSearchOpen}
          >
            <i className="bi bi-search" style={{ fontSize: "1.25rem" }} />
          </button>
        </div>
      </div>
    </nav>
  );
}

import { NavLink } from "react-router-dom";

export default function Navbar({ onSearchOpen }) {
  return (
    <nav className="navbar navbar-expand-lg navbar-light fixed-top">
      <div className="container">
        <NavLink className="navbar-brand d-flex align-items-center gap-2" to="/">
          <img src="/logo.svg" alt="Logo" className="navbar-logo" />
          <span className="d-none d-md-inline">Empoweredge Club</span>
        </NavLink>
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNav"
          aria-controls="navbarNav"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon" />
        </button>
        <div className="collapse navbar-collapse" id="navbarNav">
          <ul className="navbar-nav me-auto">
            <li className="nav-item">
              <NavLink className="nav-link" to="/">
                Home
              </NavLink>
            </li>
            <li className="nav-item">
              <NavLink className="nav-link" to="/programs">
                Programs
              </NavLink>
            </li>
            <li className="nav-item">
              <NavLink className="nav-link" to="/events">
                Events
              </NavLink>
            </li>
            <li className="nav-item dropdown">
              <button
                className="nav-link dropdown-toggle btn btn-link"
                id="aboutDropdown"
                role="button"
                data-bs-toggle="dropdown"
                aria-expanded="false"
                type="button"
              >
                About
              </button>
              <ul className="dropdown-menu" aria-labelledby="aboutDropdown">
                <li>
                  <NavLink className="dropdown-item" to="/blog">
                    Blog
                  </NavLink>
                </li>
                <li>
                  <NavLink className="dropdown-item" to="/about">
                    Company
                  </NavLink>
                </li>
              </ul>
            </li>
          </ul>
          <ul className="navbar-nav">
            <li className="nav-item">
              <NavLink className="nav-link" to="/dashboard">
                Dashboard
              </NavLink>
            </li>
            <li className="nav-item">
              <NavLink className="nav-link" to="/login">
                Login
              </NavLink>
            </li>
            <li className="nav-item ms-2">
              <NavLink
                className="btn btn-primary rounded-pill text-white d-flex align-items-center gap-1"
                to="/donate"
              >
                <i className="bi bi-heart-fill" />
                <span>Donate</span>
              </NavLink>
            </li>
          </ul>
          <button
            className="btn btn-link text-secondary ms-2 ms-lg-3"
            type="button"
            aria-label="Open search"
            title="Search"
            onClick={onSearchOpen}
          >
            <i className="bi bi-search" style={{ fontSize: "1.25rem" }} />
          </button>
        </div>
      </div>
    </nav>
  );
}

import { NavLink } from "react-router-dom";

export default function Navbar({ onSearchOpen }) {
  return (
    <nav className="navbar navbar-expand-lg navbar-light fixed-top">
      <div className="container">
        <NavLink className="navbar-brand d-flex align-items-center gap-2" to="/">
          <img src="/logo.svg" alt="Logo" className="navbar-logo" />
          <span className="d-none d-md-inline">Empoweredge Club</span>
        </NavLink>
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNav"
          aria-controls="navbarNav"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon" />
        </button>
        <div className="collapse navbar-collapse" id="navbarNav">
          <ul className="navbar-nav me-auto">
            <li className="nav-item">
              <NavLink className="nav-link" to="/">
                Home
              </NavLink>
            </li>
            <li className="nav-item">
              <NavLink className="nav-link" to="/programs">
                Programs
              </NavLink>
            </li>
            <li className="nav-item">
              <NavLink className="nav-link" to="/events">
                Events
              </NavLink>
            </li>
            <li className="nav-item dropdown">
              <button
                className="nav-link dropdown-toggle btn btn-link"
                id="aboutDropdown"
                role="button"
                data-bs-toggle="dropdown"
                aria-expanded="false"
                type="button"
              >
                About
              </button>
              <ul className="dropdown-menu" aria-labelledby="aboutDropdown">
                <li>
                  <NavLink className="dropdown-item" to="/blog">
                    Blog
                  </NavLink>
                </li>
                <li>
                  <NavLink className="dropdown-item" to="/about">
                    Company
                  </NavLink>
                </li>
              </ul>
            </li>
          </ul>
          <ul className="navbar-nav">
            <li className="nav-item">
              <NavLink className="nav-link" to="/dashboard">
                Dashboard
              </NavLink>
            </li>
            <li className="nav-item">
              <NavLink className="nav-link" to="/login">
                Login
              </NavLink>
            </li>
            <li className="nav-item ms-2">
              <NavLink
                className="btn btn-primary rounded-pill text-white d-flex align-items-center gap-1"
                to="/donate"
              >
                <i className="bi bi-heart-fill" />
                <span>Donate</span>
              </NavLink>
            </li>
          </ul>
          <button
            className="btn btn-link text-secondary ms-2 ms-lg-3"
            type="button"
            aria-label="Open search"
            title="Search"
            onClick={onSearchOpen}
          >
            <i className="bi bi-search" style={{ fontSize: "1.25rem" }} />
          </button>
        </div>
      </div>
    </nav>
  );
}
the Navigation Bar Section</p>
import { NavLink } from "react-router-dom";

export default function Navbar({ onSearchOpen }) {
  return (
    <nav className="navbar navbar-expand-lg navbar-light fixed-top">
      <div className="container">
        <NavLink className="navbar-brand d-flex align-items-center gap-2" to="/">
          <img src="/logo.svg" alt="Logo" className="navbar-logo" />
          <span className="d-none d-md-inline">Empoweredge Club</span>
        </NavLink>
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNav"
          aria-controls="navbarNav"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon" />
        </button>
        <div className="collapse navbar-collapse" id="navbarNav">
          <ul className="navbar-nav me-auto">
            <li className="nav-item">
              <NavLink className="nav-link" to="/">
                Home
              </NavLink>
            </li>
            <li className="nav-item">
              <NavLink className="nav-link" to="/programs">
                Programs
              </NavLink>
            </li>
            <li className="nav-item">
              <NavLink className="nav-link" to="/events">
                Events
              </NavLink>
            </li>
            <li className="nav-item dropdown">
              <button
                className="nav-link dropdown-toggle btn btn-link"
                id="aboutDropdown"
                role="button"
                data-bs-toggle="dropdown"
                aria-expanded="false"
                type="button"
              >
                About
              </button>
              <ul className="dropdown-menu" aria-labelledby="aboutDropdown">
                <li>
                  <NavLink className="dropdown-item" to="/blog">
                    Blog
                  </NavLink>
                </li>
                <li>
                  <NavLink className="dropdown-item" to="/about">
                    Company
                  </NavLink>
                </li>
              </ul>
            </li>
          </ul>
          <ul className="navbar-nav">
            <li className="nav-item">
              <NavLink className="nav-link" to="/dashboard">
                Dashboard
              </NavLink>
            </li>
            <li className="nav-item">
              <NavLink className="nav-link" to="/login">
                Login
              </NavLink>
            </li>
            <li className="nav-item ms-2">
              <NavLink
                className="btn btn-primary rounded-pill text-white d-flex align-items-center gap-1"
                to="/donate"
              >
                <i className="bi bi-heart-fill" />
                <span>Donate</span>
              </NavLink>
            </li>
          </ul>
          <button
            className="btn btn-link text-secondary ms-2 ms-lg-3"
            type="button"
            aria-label="Open search"
            title="Search"
            onClick={onSearchOpen}
          >
            <i className="bi bi-search" style={{ fontSize: "1.25rem" }} />
          </button>
        </div>
      </div>
    </nav>
  );
}

import { NavLink } from "react-router-dom";

export default function Navbar({ onSearchOpen }) {
  return (
    <nav className="navbar navbar-expand-lg navbar-light fixed-top">
      <div className="container">
        <NavLink className="navbar-brand d-flex align-items-center gap-2" to="/">
          <img src="/logo.svg" alt="Logo" className="navbar-logo" />
          <span className="d-none d-md-inline">Empoweredge Club</span>
        </NavLink>
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNav"
          aria-controls="navbarNav"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon" />
        </button>
        <div className="collapse navbar-collapse" id="navbarNav">
          <ul className="navbar-nav me-auto">
            <li className="nav-item">
              <NavLink className="nav-link" to="/">
                Home
              </NavLink>
            </li>
            <li className="nav-item">
              <NavLink className="nav-link" to="/programs">
                Programs
              </NavLink>
            </li>
            <li className="nav-item">
              <NavLink className="nav-link" to="/events">
                Events
              </NavLink>
            </li>
            <li className="nav-item dropdown">
              <button
                className="nav-link dropdown-toggle btn btn-link"
                id="aboutDropdown"
                role="button"
                data-bs-toggle="dropdown"
                aria-expanded="false"
                type="button"
              >
                About
              </button>
              <ul className="dropdown-menu" aria-labelledby="aboutDropdown">
                <li>
                  <NavLink className="dropdown-item" to="/blog">
                    Blog
                  </NavLink>
                </li>
                <li>
                  <NavLink className="dropdown-item" to="/about">
                    Company
                  </NavLink>
                </li>
              </ul>
            </li>
          </ul>
          <ul className="navbar-nav">
            <li className="nav-item">
              <NavLink className="nav-link" to="/dashboard">
                Dashboard
              </NavLink>
            </li>
            <li className="nav-item">
              <NavLink className="nav-link" to="/login">
                Login
              </NavLink>
            </li>
            <li className="nav-item ms-2">
              <NavLink
                className="btn btn-primary rounded-pill text-white d-flex align-items-center gap-1"
                to="/donate"
              >
                <i className="bi bi-heart-fill" />
                <span>Donate</span>
              </NavLink>
            </li>
          </ul>
          <button
            className="btn btn-link text-secondary ms-2 ms-lg-3"
            type="button"
            aria-label="Open search"
            title="Search"
            onClick={onSearchOpen}
          >
            <i className="bi bi-search" style={{ fontSize: "1.25rem" }} />
          </button>
        </div>
      </div>
    </nav>
  );
}

import { NavLink } from "react-router-dom";

export default function Navbar({ onSearchOpen }) {
  return (
    <nav className="navbar navbar-expand-lg navbar-light fixed-top">
      <div className="container">
        <NavLink className="navbar-brand d-flex align-items-center gap-2" to="/">
          <img src="/logo.svg" alt="Logo" className="navbar-logo" />
          <span className="d-none d-md-inline">Empoweredge Club</span>
        </NavLink>
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNav"
          aria-controls="navbarNav"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon" />
        </button>
        <div className="collapse navbar-collapse" id="navbarNav">
          <ul className="navbar-nav me-auto">
            <li className="nav-item">
              <NavLink className="nav-link" to="/">
                Home
              </NavLink>
            </li>
            <li className="nav-item">
              <NavLink className="nav-link" to="/programs">
                Programs
              </NavLink>
            </li>
            <li className="nav-item">
              <NavLink className="nav-link" to="/events">
                Events
              </NavLink>
            </li>
            <li className="nav-item dropdown">
              <button
                className="nav-link dropdown-toggle btn btn-link"
                id="aboutDropdown"
                role="button"
                data-bs-toggle="dropdown"
                aria-expanded="false"
                type="button"
              >
                About
              </button>
              <ul className="dropdown-menu" aria-labelledby="aboutDropdown">
                <li>
                  <NavLink className="dropdown-item" to="/blog">
                    Blog
                  </NavLink>
                </li>
                <li>
                  <NavLink className="dropdown-item" to="/about">
                    Company
                  </NavLink>
                </li>
              </ul>
            </li>
          </ul>
          <ul className="navbar-nav">
            <li className="nav-item">
              <NavLink className="nav-link" to="/dashboard">
                Dashboard
              </NavLink>
            </li>
            <li className="nav-item">
              <NavLink className="nav-link" to="/login">
                Login
              </NavLink>
            </li>
            <li className="nav-item ms-2">
              <NavLink
                className="btn btn-primary rounded-pill text-white d-flex align-items-center gap-1"
                to="/donate"
              >
                <i className="bi bi-heart-fill" />
                <span>Donate</span>
              </NavLink>
            </li>
          </ul>
          <button
            className="btn btn-link text-secondary ms-2 ms-lg-3"
            type="button"
            aria-label="Open search"
            title="Search"
            onClick={onSearchOpen}
          >
            <i className="bi bi-search" style={{ fontSize: "1.25rem" }} />
          </button>
        </div>
      </div>
    </nav>
  );
}

import { NavLink } from "react-router-dom";

export default function Navbar({ onSearchOpen }) {
  return (
    <nav className="navbar navbar-expand-lg navbar-light fixed-top">
      <div className="container">
        <NavLink className="navbar-brand d-flex align-items-center gap-2" to="/">
          <img src="/logo.svg" alt="Logo" className="navbar-logo" />
          <span className="d-none d-md-inline">Empoweredge Club</span>
        </NavLink>
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNav"
          aria-controls="navbarNav"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon" />
        </button>
        <div className="collapse navbar-collapse" id="navbarNav">
          <ul className="navbar-nav me-auto">
            <li className="nav-item">
              <NavLink className="nav-link" to="/">
                Home
              </NavLink>
            </li>
            <li className="nav-item">
              <NavLink className="nav-link" to="/programs">
                Programs
              </NavLink>
            </li>
            <li className="nav-item">
              <NavLink className="nav-link" to="/events">
                Events
              </NavLink>
            </li>
            <li className="nav-item dropdown">
              <button
                className="nav-link dropdown-toggle btn btn-link"
                id="aboutDropdown"
                role="button"
                data-bs-toggle="dropdown"
                aria-expanded="false"
                type="button"
              >
                About
              </button>
              <ul className="dropdown-menu" aria-labelledby="aboutDropdown">
                <li>
                  <NavLink className="dropdown-item" to="/blog">
                    Blog
                  </NavLink>
                </li>
                <li>
                  <NavLink className="dropdown-item" to="/about">
                    Company
                  </NavLink>
                </li>
              </ul>
            </li>
          </ul>
          <ul className="navbar-nav">
            <li className="nav-item">
              <NavLink className="nav-link" to="/dashboard">
                Dashboard
              </NavLink>
            </li>
            <li className="nav-item">
              <NavLink className="nav-link" to="/login">
                Login
              </NavLink>
            </li>
            <li className="nav-item ms-2">
              <NavLink
                className="btn btn-primary rounded-pill text-white d-flex align-items-center gap-1"
                to="/donate"
              >
                <i className="bi bi-heart-fill" />
                <span>Donate</span>
              </NavLink>
            </li>
          </ul>
          <button
            className="btn btn-link text-secondary ms-2 ms-lg-3"
            type="button"
            aria-label="Open search"
            title="Search"
            onClick={onSearchOpen}
          >
            <i className="bi bi-search" style={{ fontSize: "1.25rem" }} />
          </button>
        </div>
      </div>
    </nav>
  );
}

import { NavLink } from "react-router-dom";

export default function Navbar({ onSearchOpen }) {
  return (
    <nav className="navbar navbar-expand-lg navbar-light fixed-top">
      <div className="container">
        <NavLink className="navbar-brand d-flex align-items-center gap-2" to="/">
          <img src="/logo.svg" alt="Logo" className="navbar-logo" />
          <span className="d-none d-md-inline">Empoweredge Club</span>
        </NavLink>
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNav"
          aria-controls="navbarNav"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon" />
        </button>
        <div className="collapse navbar-collapse" id="navbarNav">
          <ul className="navbar-nav me-auto">
            <li className="nav-item">
              <NavLink className="nav-link" to="/">
                Home
              </NavLink>
            </li>
            <li className="nav-item">
              <NavLink className="nav-link" to="/programs">
                Programs
              </NavLink>
            </li>
            <li className="nav-item">
              <NavLink className="nav-link" to="/events">
                Events
              </NavLink>
            </li>
            <li className="nav-item dropdown">
              <button
                className="nav-link dropdown-toggle btn btn-link"
                id="aboutDropdown"
                role="button"
                data-bs-toggle="dropdown"
                aria-expanded="false"
                type="button"
              >
                About
              </button>
              <ul className="dropdown-menu" aria-labelledby="aboutDropdown">
                <li>
                  <NavLink className="dropdown-item" to="/blog">
                    Blog
                  </NavLink>
                </li>
                <li>
                  <NavLink className="dropdown-item" to="/about">
                    Company
                  </NavLink>
                </li>
              </ul>
            </li>
          </ul>
          <ul className="navbar-nav">
            <li className="nav-item">
              <NavLink className="nav-link" to="/dashboard">
                Dashboard
              </NavLink>
            </li>
            <li className="nav-item">
              <NavLink className="nav-link" to="/login">
                Login
              </NavLink>
            </li>
            <li className="nav-item ms-2">
              <NavLink
                className="btn btn-primary rounded-pill text-white d-flex align-items-center gap-1"
                to="/donate"
              >
                <i className="bi bi-heart-fill" />
                <span>Donate</span>
              </NavLink>
            </li>
          </ul>
          <button
            className="btn btn-link text-secondary ms-2 ms-lg-3"
            type="button"
            aria-label="Open search"
            title="Search"
            onClick={onSearchOpen}
          >
            <i className="bi bi-search" style={{ fontSize: "1.25rem" }} />
          </button>
        </div>
      </div>
    </nav>
  );
}

import { NavLink } from "react-router-dom";

export default function Navbar({ onSearchOpen }) {
  return (
    <nav className="navbar navbar-expand-lg navbar-light fixed-top">
      <div className="container">
        <NavLink className="navbar-brand d-flex align-items-center gap-2" to="/">
          <img src="/logo.svg" alt="Logo" className="navbar-logo" />
          <span className="d-none d-md-inline">Empoweredge Club</span>
        </NavLink>
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNav"
          aria-controls="navbarNav"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon" />
        </button>
        <div className="collapse navbar-collapse" id="navbarNav">
          <ul className="navbar-nav me-auto">
            <li className="nav-item">
              <NavLink className="nav-link" to="/">
                Home
              </NavLink>
            </li>
            <li className="nav-item">
              <NavLink className="nav-link" to="/programs">
                Programs
              </NavLink>
            </li>
            <li className="nav-item">
              <NavLink className="nav-link" to="/events">
                Events
              </NavLink>
            </li>
            <li className="nav-item dropdown">
              <button
                className="nav-link dropdown-toggle btn btn-link"
                id="aboutDropdown"
                role="button"
                data-bs-toggle="dropdown"
                aria-expanded="false"
                type="button"
              >
                About
              </button>
              <ul className="dropdown-menu" aria-labelledby="aboutDropdown">
                <li>
                  <NavLink className="dropdown-item" to="/blog">
                    Blog
                  </NavLink>
                </li>
                <li>
                  <NavLink className="dropdown-item" to="/about">
                    Company
                  </NavLink>
                </li>
              </ul>
            </li>
          </ul>
          <ul className="navbar-nav">
            <li className="nav-item">
              <NavLink className="nav-link" to="/dashboard">
                Dashboard
              </NavLink>
            </li>
            <li className="nav-item">
              <NavLink className="nav-link" to="/login">
                Login
              </NavLink>
            </li>
            <li className="nav-item ms-2">
              <NavLink
                className="btn btn-primary rounded-pill text-white d-flex align-items-center gap-1"
                to="/donate"
              >
                <i className="bi bi-heart-fill" />
                <span>Donate</span>
              </NavLink>
            </li>
          </ul>
          <button
            className="btn btn-link text-secondary ms-2 ms-lg-3"
            type="button"
            aria-label="Open search"
            title="Search"
            onClick={onSearchOpen}
          >
            <i className="bi bi-search" style={{ fontSize: "1.25rem" }} />
          </button>
        </div>
      </div>
    </nav>
  );
}
