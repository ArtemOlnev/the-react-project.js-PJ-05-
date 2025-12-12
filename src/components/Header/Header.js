import React from 'react';
import UserMenu from '../UserMenu/UserMenu';
import './Header.css';

const Header = () => {
  return (
    <header className="header">
      <div className="logo">
        <h1>Awesome Kanban Board</h1>
      </div>
      <UserMenu />
    </header>
  );
};

export default Header;