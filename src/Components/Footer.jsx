import React from 'react'
import "./Footer.css"

export default function Footer() {
  return (
     <footer className="simple-footer">
        <div className="footer-container">
            <h2 className="footer-title">Follow Us</h2>
            
            <div className="social-icons">
                <a href="#" aria-label="telegram"><i className="fa-brands fa-telegram"></i></a>
                <a href="#" aria-label="Facebook"><i className="fa-brands fa-facebook"></i></a>
                <a href="#" aria-label="Twitter"><i className="fa-brands fa-github"></i></a>
                <a href="#" aria-label="Instagram"><i className="fab fa-instagram"></i></a>
                <a href="#" aria-label="LinkedIn"><i className="fa-brands fa-linkedin"></i></a>
                
            </div>
            
            <div className="footer-links">
                <a href="privacy-policy.html">Privacy Policy</a>
                <span className="separator">|</span>
                <a href="about-us.html"> about us</a>
            </div>
        </div>
    </footer>
  )
}
