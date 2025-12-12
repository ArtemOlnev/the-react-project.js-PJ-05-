import React, { useState, useRef, useEffect } from 'react';
import './UserMenu.css';

const UserMenu = () => {
  const [isOpen, setIsOpen] = useState(false);
  const menuRef = useRef(null);

  const toggleMenu = () => {
    setIsOpen(!isOpen);
  };

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (menuRef.current && !menuRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  // Inline стили для изображений
  const avatarStyle = {
    width: '40px',
    height: '40px',
    borderRadius: '50%',
    backgroundImage: 'url(/images/user-avatar.png)',
    backgroundSize: 'cover',
    backgroundPosition: 'center',
    backgroundRepeat: 'no-repeat',
    position: 'absolute',
    left: '0'
  };

  const arrowStyle = {
    width: '12px',
    height: '8px',
    backgroundImage: 'url(/images/Vector.png)',
    backgroundSize: 'contain',
    backgroundPosition: 'center',
    backgroundRepeat: 'no-repeat',
    position: 'absolute',
    right: '0',
    top: '50%',
    transform: `translateY(-50%) ${isOpen ? 'rotate(180deg)' : 'rotate(0deg)'}`,
    transition: 'transform 0.3s ease'
  };

  return (
    <div className="user-menu" ref={menuRef}>
      <button className="user-toggle" onClick={toggleMenu}>
        <div style={avatarStyle}></div>
        <span style={arrowStyle}></span>
      </button>
      
      {isOpen && (
        <div className="dropdown-menu">
          <div className="dropdown-item">Profile</div>
          <div className="dropdown-item">Log Out</div>
        </div>
      )}
    </div>
  );
};

export default UserMenu;