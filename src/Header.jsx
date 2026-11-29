import React from "react";

function Header() {
  return (
    <header className="header">
      <div className="logo">
        🛍️ MyShop
      </div>
      <nav>

        
        <a href="#home" className="active">Home</a>
        <a href="#shop">Shop</a>
      </nav>

      <div className="header-right">
        <input
          type="text"
          placeholder="🔍 Search shoes, watches, audio..."
        />
        <span>👤</span>
        <span>🛒</span>
      </div>
    </header>
  );
}

export default Header;