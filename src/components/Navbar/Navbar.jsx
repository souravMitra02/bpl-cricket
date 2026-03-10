import React from 'react';
import logo from '../../assets/logo.png';
import coinLogo from '../../assets/coin.png';
const Navbar = () => {
    return (
         <div className="navbar max-w-[1200px] mx-auto">
  <div className="flex-1">
   <img className='w-16 h-16' src={logo} alt="logo" />
  </div>
  <div className="flex justify-center items-center gap-2 border-2 border-gray-300 px-3 py-2 rounded-md">
          <span>0 Coin</span>
          <img className='w-5 h-5' src={coinLogo} alt="coinLogo" />
  </div>
</div>
    );
};

export default Navbar;