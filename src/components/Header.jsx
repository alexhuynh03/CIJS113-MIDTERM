import React from 'react';

const Header = () => {
  return (
    <header className="header">
      <h1 className="logo">Anonime</h1>
      <nav className="nav">
        <a href="#home">Home</a>
        <a href="#list">List anime</a>
      </nav>
      <div className="search-bar">
        <input type="text" placeholder="Search anime or movie" />
      </div>
    </header>
  );
};

export default Header;