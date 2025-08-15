import React, { useEffect, useState } from "react";
import "./Navbar.css";
import Hamburger from "../../assets/Hamburger.png";
import { Link as ScrollLink } from "react-scroll";
import { Link } from "react-router-dom";
import { HashLink } from "react-router-hash-link";
import { useLocation } from "react-router-dom";

const Navbar = () => {
  const location = useLocation();
  let pageClass = "";

  if (location.pathname === "/login") pageClass = "nav-login";
  else if (location.pathname === "/men") pageClass = "nav-men";
  else if (location.pathname === "/women") pageClass = "nav-women";
  else if (location.pathname === "/kids") pageClass = "nav-kids";
  else if (location.pathname === "/signup") pageClass = "nav-signup";
  else if (location.pathname === "/welcome") pageClass = "nav-welcome";

  const [mobileView, setMobileView] = useState(false);
  const tooglemenu = () => {
    mobileView ? setMobileView(false) : setMobileView(true);
  };

  const [sticky, setSticky] = useState(false);
  useEffect(() => {
    window.addEventListener("scroll", () => {
      window.scrollY > 600 ? setSticky(true) : setSticky(false);
    });
  });

  const [color, setColor] = useState(false);
  useEffect(() => {
    window.addEventListener("scroll", () => {
      window.scrollY > 600 ? setColor(true) : setColor(false);
    });
  });
  return (
    <nav className={`${sticky ? "dark-nav" : ""} ${pageClass}`}>
      <div className="nav-bar">
        {/* <h1 className="nav-logo">Logo</h1> */}
        <span className="nav-logo">Logo</span>

        <ul className={mobileView ? "" : "hide-mobile-menu"}>
          <div>
            {/* HOME */}
            <li>
              <HashLink
                smooth
                to="/#hero"
                scroll={el => {
                  const yOffset = 0; // Set your offset here (e.g. height of navbar)
                  const y = el.getBoundingClientRect().top + window.pageYOffset + yOffset;
                  window.scrollTo({ top: y, behavior: 'smooth' });
                }}
              >
                <li>Home</li>
            </HashLink>
              {/* <ScrollLink to="slider" smooth={true} offset={0} duration={500}>
                <Link to={"/"}>Home</Link>
              </ScrollLink> */}
            </li>

            {/* SERVICES */}
            <HashLink
                smooth
                to="/#services"
                scroll={el => {
                  const yOffset = -80; // Set your offset here (e.g. height of navbar)
                  const y = el.getBoundingClientRect().top + window.pageYOffset + yOffset;
                  window.scrollTo({ top: y, behavior: 'smooth' });
                }}
              >
                <li>Services</li>
            </HashLink>

            {/* <li><ScrollLink to='services' smooth={true} offset={-260} duration={500}><Link to={"/services"}>Service</Link></ScrollLink></li> */}

            {/* CATEGORIES */}
            <li className="dropdown">
               <HashLink
                smooth
                to="/#categories"
                className="nav-categories"
                scroll={el => {
                  const yOffset = -100; // Set your offset here (e.g. height of navbar)
                  const y = el.getBoundingClientRect().top + window.pageYOffset + yOffset;
                  window.scrollTo({ top: y, behavior: 'smooth' });
                }}
              >
                <li>Categories</li>
            </HashLink>
            
              {/* <ScrollLink to='categories' smooth={true} offset={-260} duration={500}><Link to={"/"}>Home</Link><li>Categories</li></ScrollLink> */}
              <div
                className={`dropdown-content ${
                  color ? "drop" : ""
                } ${pageClass}`}
              >
                <Link to={"/men"}>Men</Link>
                <Link to={"/women"}>Women</Link>
                <Link to={"/kids"}>Kids</Link>
              </div>
            </li>

            {/* NEW ARRIVAL */}
              <HashLink
                smooth
                to="/#new_arrival"
                scroll={el => {
                  const yOffset = -80; // Set your offset here (e.g. height of navbar)
                  const y = el.getBoundingClientRect().top + window.pageYOffset + yOffset;
                  window.scrollTo({ top: y, behavior: 'smooth' });
                }}
              >
                <li>New Arrival</li>
            </HashLink>
            
            {/* CONTACT US   */}
            <HashLink
                smooth
                to="/#contact"
                scroll={el => {
                  const yOffset = -80; // Set your offset here (e.g. height of navbar)
                  const y = el.getBoundingClientRect().top + window.pageYOffset + yOffset;
                  window.scrollTo({ top: y, behavior: 'smooth' });
                }}
              >
                 <li>Contact</li>
            </HashLink>
           
          </div>
        </ul>

        <div className="cart-box">
          <Link to="/login">
            <span>👤 Login</span>
          </Link>
          <span>🛒 Cart </span>
        </div>
      </div>

      <img src={Hamburger} alt="" className="menu-icon" onClick={tooglemenu} />
    </nav>
  );
};

export default Navbar;
