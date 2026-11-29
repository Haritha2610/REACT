// import { ShoppingBag, ShoppingCart, User } from 'lucide-react';
// import Logo from './components/layout/Logo';

// function Header(){
//     return(
//         <header>
//             <div>   
//                 <ShoppingBag />
//                 <a href="/" arial-label="MyShop">
//                     <Logo />
                    
//                 </a>
//                 <nav>
//                     <a href ='/'>Home</a>
//                     <a href ='/'>Shop</a>
//                 </nav>
//                 <form>
//                     <input type = "Search" placeholder='search products in this app' aria-label = ' Search products' />
//                 </form>
//                 <div>
//                     <a href ='/Login' aria-label='Sign in'>
//                         <User />
//                     </a>
//                     <a href = '/cart' aria-label='cart'>
//                     <ShoppingCart />
//                     <span>0</span>
//                     </a>
                    

//                 </div>
//             </div>
//         </header>
//     )
// }
// export default Header;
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