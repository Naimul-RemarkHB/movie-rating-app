import React from "react";
import "../styles/footer.css";

const Footer = () => {
  return (
    <>
      <footer>
        <div className="footer-container">
          <div className="footer-section">
            <h3>UPCOMING MOVIES</h3>
            <ul className="upcoming-movies">
              <li>JAVVAN</li>
              <li>The Vampire Diaries</li>
              <li>Barbie</li>
              <li>Teen all</li>
              <li>NCIS</li>
            </ul>
          </div>
          <div className="footer-section">
            <h3>ADDITIONAL PAGES</h3>
            <ul className="additional-pages">
              <li>
                <i className="fas fa-file-contract" /> Terms &amp; Conditions
              </li>
              <li>
                <i className="fas fa-shield-alt" /> Privacy Policy
              </li>
              <li>
                <i className="fas fa-cookie-bite" /> Cookie Policy
              </li>
            </ul>
          </div>
          <div className="footer-section movie-world">
            <div>
              <h3>MOVIE WORLD</h3>
              <div className="copyright text-align-left">
                <p>© 2021 movieworld.com. All Rights Reserved.</p>
                <p>
                  This site is not affiliated or owned by the listed movie
                  streaming platform owners.
                </p>
              </div>
              <div className="social-icons">
                <a href="#">
                  <i className="fab fa-facebook-f" />
                </a>
                <a href="#">
                  <i className="fab fa-twitter" />
                </a>
                <a href="#">
                  <i className="fab fa-linkedin" />
                </a>
              </div>
            </div>
          </div>
        </div>
        <div className="copyright">
          <p>© 2021 movieworld.com. All Rights Reserved.</p>
        </div>
      </footer>
    </>
  );
};

export default Footer;
