"use client";
import { context } from "@/context/context";
import Link from "next/link";
import { useContext, useEffect, useState } from "react";

const TopBar = ({ onePage }) => {
  const [toggle, setToggle] = useState(false);
  const { modeChange, mode } = useContext(context);

  useEffect(() => {
    modeChange(JSON.parse(localStorage.getItem("trueman")));
  }, []);

  return (
    <div
      className="trm-top-bar"
      data-scroll=""
      data-scroll-sticky=""
      data-scroll-target="#content"
      data-scroll-offset={-10}
    >
      <div className="container">
        <div className="trm-left-side">
          {/* logo */}
          <Link legacyBehavior href="/">
            <a className="trm-logo-frame trm-anima-link">
              <div className="trm-logo-text">
                FahaD<span>FareeD</span>
              </div>
            </a>
          </Link>
          {/* logo end */}
        </div>
        <div className={`trm-right-side ${toggle ? "trm-active" : ""}`}>
          {/* menu */}
          <div className="trm-menu">
            <nav>
              {onePage ? (
                <OnePageMenu />
              ) : (
                <ul>
                  <li className="menu-item-has-children">
                    <Link legacyBehavior href="/">
                      Home
                    </Link>
                  
                  </li>
                  <li className="menu-item-has-children">
                    <Link legacyBehavior href="portfolio">
                      Portfolio
                    </Link>
                  </li>
                  <li>
                    <Link legacyBehavior href="resume">
                      Resume
                    </Link>
                  </li>
                  <li>
                    <Link legacyBehavior href="contact">
                      Contact
                    </Link>
                  </li>
                </ul>
              )}
            </nav>
          </div>
          {/* menu end */}
          {/* mode switcher place */}
        

          {/* mode switcher place end */}
          {/* action button */}
          <a href="https://drive.usercontent.google.com/download?id=1tAdVV6FSzAkman-RzRp5127sg6Y_sQWR&export=download&authuser=0&confirm=t&uuid=5625285c-22a6-436b-8c14-9a0fb8614da6&at=AN8xHopcgomHZYbzpYeK9X-4DHFl:1756291263236" download className="trm-btn trm-btn-sm">
  Download CV <i className="fas fa-arrow-down" />
</a>
          {/* action button end */}
        </div>
        <div
          className={`trm-menu-btn ${toggle ? "trm-active" : ""}`}
          onClick={() => setToggle(!toggle)}
        >
          <span />
        </div>
      </div>
    </div>
  );
};
export default TopBar;

const OnePageMenu = () => {
  return (
    <ul>
      <li>
        <a
          href="#home-triger"
          data-scroll-to="#home-triger"
          data-scroll-offset={-10}
        >
          Home
        </a>
        <ul>
          <li>
            <Link href="onepage-image">Image</Link>
          </li>
          <li>
            <Link href="onepage-video">Video</Link>
          </li>
          <li>
            <Link href="onepage-slideshow">Slideshow</Link>
          </li>
        </ul>
      </li>
      <li id="about-link">
        <a
          href="#about-triger"
          data-scroll-to="#about-triger"
          data-scroll-offset={-130}
        >
          About
        </a>
      </li>
      <li id="portfolio-link">
        <a
          href="#portfolio-triger"
          data-scroll-to="#portfolio-triger"
          data-scroll-offset={-130}
        >
          Portfolio
        </a>
      </li>
      <li id="resume-link">
        <a
          href="#resume-triger"
          data-scroll-to="#resume-triger"
          data-scroll-offset={-130}
        >
          Resume
        </a>
      </li>
      <li id="contact-link">
        <a
          href="#contact-triger"
          data-scroll-to="#contact-triger"
          data-scroll-offset={-130}
        >
          Contact
        </a>
      </li>
    </ul>
  );
};
