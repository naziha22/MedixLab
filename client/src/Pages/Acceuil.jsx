import React from 'react';

function Header() {
  return (
    <header className="header">
     
      <nav className="navigation">
        <ul>
          <li><a href="/">Home</a></li>
          <li><a href="/login">Login</a></li>
          <li><a href="/services">Services</a></li>
          <li><a href="/patients">For Patients</a></li>
          <li><a href="/contact">Contact Us</a></li>
        </ul>
      </nav>
    </header>
  );
}

export default Header;