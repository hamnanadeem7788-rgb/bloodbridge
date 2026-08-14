import { Link, useNavigate } from "react-router-dom";

import {
  FaUserAlt,
  FaBars,
  FaTimes,
  FaSearch,
  FaChevronDown
} from "react-icons/fa";

import { useState } from "react";

import "../App.css";

import logo from "../assets/logo.jpg";


function Navbar() {

  const [menuOpen, setMenuOpen] = useState(false);

  const [searchOpen, setSearchOpen] = useState(false);

  const [search, setSearch] = useState("");

  const [openDropdown, setOpenDropdown] = useState(null);

  const navigate = useNavigate();


  /* =========================
     SEARCH DATA
  ========================= */

  const searchItems = [

    {
      title: "Home",
      description: "BloodBridge home page",
      keywords: "home bloodbridge",
      link: "/"
    },

    {
      title: "Request Blood",
      description: "Request blood for a patient in need",
      keywords: "request blood emergency patient",
      link: "/request-blood"
    },

    {
      title: "Donate Blood",
      description: "Become a blood donor and save lives",
      keywords: "donate blood donor donation",
      link: "/donate-blood"
    },

    {
      title: "About Us",
      description: "Learn more about BloodBridge",
      keywords: "about mission vision organization",
      link: "/about"
    },

    {
      title: "Contact",
      description: "Get in touch with BloodBridge",
      keywords: "contact phone email location",
      link: "/contact"
    },

    {
      title: "FAQs",
      description: "Find answers to common questions",
      keywords: "faq faqs questions answers",
      link: "/faqs"
    },

    {
      title: "A+ Blood",
      description: "Information about A positive blood",
      keywords: "a+ a positive blood group",
      link: "/request-blood"
    },

    {
      title: "A- Blood",
      description: "Information about A negative blood",
      keywords: "a- a negative blood group",
      link: "/request-blood"
    },

    {
      title: "B+ Blood",
      description: "Information about B positive blood",
      keywords: "b+ b positive blood group",
      link: "/request-blood"
    },

    {
      title: "B- Blood",
      description: "Information about B negative blood",
      keywords: "b- b negative blood group",
      link: "/request-blood"
    },

    {
      title: "AB+ Blood",
      description: "Information about AB positive blood",
      keywords: "ab+ ab positive blood group",
      link: "/request-blood"
    },

    {
      title: "AB- Blood",
      description: "Information about AB negative blood",
      keywords: "ab- ab negative blood group",
      link: "/request-blood"
    },

    {
      title: "O+ Blood",
      description: "Information about O positive blood",
      keywords: "o+ o positive blood group",
      link: "/request-blood"
    },

    {
      title: "O- Blood",
      description: "Information about O negative blood",
      keywords: "o- o negative blood group",
      link: "/request-blood"
    }

  ];


  /* =========================
     SEARCH FILTER
  ========================= */

  const filteredResults = searchItems.filter((item) => {

    const searchText = search.toLowerCase().trim();

    if (!searchText) {
      return false;
    }

    return (
      item.title.toLowerCase().includes(searchText) ||
      item.description.toLowerCase().includes(searchText) ||
      item.keywords.toLowerCase().includes(searchText)
    );

  });


  /* =========================
     SEARCH RESULT CLICK
  ========================= */

  const handleResultClick = (link) => {

    navigate(link);

    setSearch("");

    setSearchOpen(false);

    setMenuOpen(false);

    setOpenDropdown(null);

  };


  /* =========================
     DROPDOWN
  ========================= */

  const handleDropdown = (name) => {

    if (openDropdown === name) {

      setOpenDropdown(null);

    } else {

      setOpenDropdown(name);

    }

  };


  /* =========================
     CLOSE MENU
  ========================= */

  const closeMenu = () => {

    setMenuOpen(false);

    setOpenDropdown(null);

  };


  return (

    <nav className="navbar">


      {/* =========================
          LOGO
      ========================= */}

      <div className="logo">

        <img
          src={logo}
          alt="Blood Bridge Logo"
        />

        <h2>
          Blood<span>Bridge</span>
        </h2>

      </div>


      {/* =========================
          NAVIGATION
      ========================= */}

      <ul
        className={
          menuOpen
            ? "nav-links active"
            : "nav-links"
        }
      >


        {/* =========================
            HOME
        ========================= */}

        <li className="dropdown">

          <div className="dropdown-main">

            <Link
              to="/"
              onClick={closeMenu}
            >
              Home
            </Link>

            <button
              className="dropdown-arrow"
              onClick={() =>
                handleDropdown("home")
              }
            >

              <FaChevronDown
                className={
                  openDropdown === "home"
                    ? "arrow rotate"
                    : "arrow"
                }
              />

            </button>

          </div>


          {openDropdown === "home" && (

            <div className="dropdown-menu">

              <span>
                Hero Section
              </span>

              <span>
                Our Impact
              </span>

              <span>
                How It Works
              </span>

              <span>
                Donor Reviews
              </span>

            </div>

          )}

        </li>


        {/* =========================
            REQUEST BLOOD
        ========================= */}

        <li className="dropdown">

          <div className="dropdown-main">

            <Link
              to="/request-blood"
              onClick={closeMenu}
            >
              Request Blood
            </Link>

            <button
              className="dropdown-arrow"
              onClick={() =>
                handleDropdown("request")
              }
            >

              <FaChevronDown
                className={
                  openDropdown === "request"
                    ? "arrow rotate"
                    : "arrow"
                }
              />

            </button>

          </div>


          {openDropdown === "request" && (

            <div className="dropdown-menu">

              <Link
                to="/request-blood"
                onClick={closeMenu}
              >
                Request Blood
              </Link>

              <span>
                Blood Groups
              </span>

              <span>
                Emergency Request
              </span>

            </div>

          )}

        </li>


        {/* =========================
            DONATE BLOOD
        ========================= */}

        <li className="dropdown">

          <div className="dropdown-main">

            <Link
              to="/donate-blood"
              onClick={closeMenu}
            >
              Donate Blood
            </Link>

            <button
              className="dropdown-arrow"
              onClick={() =>
                handleDropdown("donate")
              }
            >

              <FaChevronDown
                className={
                  openDropdown === "donate"
                    ? "arrow rotate"
                    : "arrow"
                }
              />

            </button>

          </div>


          {openDropdown === "donate" && (

            <div className="dropdown-menu">

              <Link
                to="/donate-blood"
                onClick={closeMenu}
              >
                Why Donate
              </Link>

              <span>
                Who Can Donate
              </span>

              <span>
                How It Works
              </span>

              <span>
                Become a Donor
              </span>

            </div>

          )}

        </li>


        {/* =========================
            ABOUT US
        ========================= */}

        <li className="dropdown">

          <div className="dropdown-main">

            <Link
              to="/about"
              onClick={closeMenu}
            >
              About Us
            </Link>

            <button
              className="dropdown-arrow"
              onClick={() =>
                handleDropdown("about")
              }
            >

              <FaChevronDown
                className={
                  openDropdown === "about"
                    ? "arrow rotate"
                    : "arrow"
                }
              />

            </button>

          </div>


          {openDropdown === "about" && (

            <div className="dropdown-menu">

              <Link
                to="/about"
                onClick={closeMenu}
              >
                About BloodBridge
              </Link>

              <span>
                Our Mission
              </span>

              <span>
                Our Vision
              </span>

              <span>
                How We Work
              </span>

            </div>

          )}

        </li>


        {/* =========================
            CONTACT
        ========================= */}

        <li className="dropdown">

          <div className="dropdown-main">

            <Link
              to="/contact"
              onClick={closeMenu}
            >
              Contact
            </Link>

            <button
              className="dropdown-arrow"
              onClick={() =>
                handleDropdown("contact")
              }
            >

              <FaChevronDown
                className={
                  openDropdown === "contact"
                    ? "arrow rotate"
                    : "arrow"
                }
              />

            </button>

          </div>


          {openDropdown === "contact" && (

            <div className="dropdown-menu">

              <span>
                Contact Information
              </span>

              <span>
                Send a Message
              </span>

              <span>
                Our Location
              </span>

            </div>

          )}

        </li>


        {/* =========================
            FAQs
        ========================= */}

        <li className="dropdown">

          <div className="dropdown-main">

            <Link
              to="/faqs"
              onClick={closeMenu}
            >
              FAQs
            </Link>

            <button
              className="dropdown-arrow"
              onClick={() =>
                handleDropdown("faq")
              }
            >

              <FaChevronDown
                className={
                  openDropdown === "faq"
                    ? "arrow rotate"
                    : "arrow"
                }
              />

            </button>

          </div>


          {openDropdown === "faq" && (

            <div className="dropdown-menu">

              <span>
                General Questions
              </span>

              <span>
                Blood Donation FAQs
              </span>

              <span>
                Blood Request FAQs
              </span>

            </div>

          )}

        </li>

      </ul>


      {/* =========================
          LOGIN + SEARCH
      ========================= */}

      <div className="nav-buttons">

        <Link
          to="/login"
          className="login-btn"
        >
          <FaUserAlt />
        </Link>


        <button
          className="search-btn"
          onClick={() =>
            setSearchOpen(!searchOpen)
          }
        >
          <FaSearch />
        </button>

      </div>


      {/* =========================
          MOBILE MENU
      ========================= */}

      <div
        className="menu-icon"
        onClick={() =>
          setMenuOpen(!menuOpen)
        }
      >

        {menuOpen ? (
          <FaTimes />
        ) : (
          <FaBars />
        )}

      </div>


      {/* =========================
          SEARCH
      ========================= */}

      {searchOpen && (

        <div className="navbar-search">


          <div className="search-input-box">

            <FaSearch />

            <input
              type="text"
              placeholder="Search BloodBridge..."
              value={search}
              onChange={(e) =>
                setSearch(e.target.value)
              }
              autoFocus
            />


            <button
              className="clear-search"
              onClick={() =>
                setSearch("")
              }
            >

              {search && <FaTimes />}

            </button>

          </div>


          {/* SEARCH RESULTS */}

          {search && (

            <div className="search-results">

              {filteredResults.length > 0 ? (

                filteredResults.map(
                  (item, index) => (

                    <div
                      className="search-result"
                      key={index}
                      onClick={() =>
                        handleResultClick(
                          item.link
                        )
                      }
                    >

                      <div className="result-icon">

                        <FaSearch />

                      </div>


                      <div>

                        <h4>
                          {item.title}
                        </h4>

                        <p>
                          {item.description}
                        </p>

                      </div>

                    </div>

                  )
                )

              ) : (

                <div className="no-results">
                  No results found.
                </div>

              )}

            </div>

          )}

        </div>

      )}

    </nav>

  );

}

export default Navbar;