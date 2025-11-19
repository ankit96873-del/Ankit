import React, { useState } from 'react';
import type { Page } from '../types';

interface HeaderProps {
  onNavigate: (page: Page) => void;
  currentPage: Page;
}

const NavLink: React.FC<{
  page: Page;
  currentPage: Page;
  onClick: () => void;
  children: React.ReactNode;
}> = ({ page, currentPage, onClick, children }) => (
  <button
    onClick={onClick}
    className={`px-4 py-2 rounded-md text-sm font-medium transition-colors duration-300 ${
      currentPage === page
        ? 'bg-amber-500 text-gray-900'
        : 'text-gray-300 hover:bg-gray-700 hover:text-white'
    }`}
  >
    {children}
  </button>
);

const Logo = () => (
    <div className="flex items-center gap-2">
        <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-amber-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5">
            <path strokeLinecap="round" strokeLinejoin="round" d="M7.848 8.25l-1.696 1.696a1.875 1.875 0 102.652 2.652L10.5 10.909m0 0L13.091 8.25m-2.591 2.652l6.101 6.101a1.875 1.875 0 102.652-2.652L13.09 8.25m-2.59 2.652l2.59-2.652m0 0l2.592-2.652a1.875 1.875 0 10-2.652-2.652L10.5 10.909" />
            <circle cx="9" cy="15" r="2.25" stroke="currentColor" strokeWidth="1.5" />
            <circle cx="15" cy="9" r="2.25" stroke="currentColor" strokeWidth="1.5" />
        </svg>
        <span className="text-white font-serif text-2xl font-bold hidden sm:block">
            S.K Hair Saloon
        </span>
    </div>
);


const Header: React.FC<HeaderProps> = ({ onNavigate, currentPage }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const handleNav = (page: Page) => {
    onNavigate(page);
    setIsMenuOpen(false);
  };

  return (
    <header className="bg-gray-800/80 backdrop-blur-sm sticky top-0 z-50 shadow-lg shadow-black/20">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center">
            <button onClick={() => handleNav('home')} className="flex-shrink-0">
              <Logo />
            </button>
          </div>
          <div className="hidden md:block">
            <div className="ml-10 flex items-baseline space-x-4">
              <NavLink page="home" currentPage={currentPage} onClick={() => handleNav('home')}>Home</NavLink>
              <NavLink page="try-on" currentPage={currentPage} onClick={() => handleNav('try-on')}>Try Hairstyles</NavLink>
              <NavLink page="services" currentPage={currentPage} onClick={() => handleNav('services')}>Services</NavLink>
              <NavLink page="booking" currentPage={currentPage} onClick={() => handleNav('booking')}>Book Now</NavLink>
              <NavLink page="admin" currentPage={currentPage} onClick={() => handleNav('admin')}>Admin</NavLink>
            </div>
          </div>
          <div className="-mr-2 flex md:hidden">
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              type="button"
              className="bg-gray-800 inline-flex items-center justify-center p-2 rounded-md text-gray-400 hover:text-white hover:bg-gray-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-800 focus:ring-white"
              aria-controls="mobile-menu"
              aria-expanded="false"
            >
              <span className="sr-only">Open main menu</span>
              {isMenuOpen ? (
                <svg className="block h-6 w-6" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                </svg>
              ) : (
                <svg className="block h-6 w-6" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              )}
            </button>
          </div>
        </div>
      </div>

      {isMenuOpen && (
        <div className="md:hidden" id="mobile-menu">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            <button onClick={() => handleNav('home')} className="text-gray-300 hover:bg-gray-700 hover:text-white block px-3 py-2 rounded-md text-base font-medium w-full text-left">Home</button>
            <button onClick={() => handleNav('try-on')} className="text-gray-300 hover:bg-gray-700 hover:text-white block px-3 py-2 rounded-md text-base font-medium w-full text-left">Try Hairstyles</button>
            <button onClick={() => handleNav('services')} className="text-gray-300 hover:bg-gray-700 hover:text-white block px-3 py-2 rounded-md text-base font-medium w-full text-left">Services</button>
            <button onClick={() => handleNav('booking')} className="text-gray-300 hover:bg-gray-700 hover:text-white block px-3 py-2 rounded-md text-base font-medium w-full text-left">Book Now</button>
            <button onClick={() => handleNav('admin')} className="text-gray-300 hover:bg-gray-700 hover:text-white block px-3 py-2 rounded-md text-base font-medium w-full text-left">Admin</button>
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;