import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Search, Bell, Menu, X, LogOut } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const Navbar: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();
  const { user, logout } = useAuth();

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 0) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'TV Shows', path: '/#' },
    { name: 'Movies', path: '/#' },
    { name: 'New & Popular', path: '/#' },
    { name: 'My List', path: '/profile' },
  ];

  return (
    <nav className={`fixed top-0 w-full z-50 transition-colors duration-300 ${isScrolled ? 'bg-[#141414]' : 'bg-gradient-to-b from-black/80 to-transparent'}`}>
      <div className="px-4 md:px-12 py-4 flex items-center justify-between">
        <div className="flex items-center gap-8">
          <Link to="/" className="text-red-600 text-2xl md:text-3xl font-bold tracking-tighter">
            NETFLUX
          </Link>
          {user && (
            <ul className="hidden md:flex gap-6 text-sm text-gray-300">
              {navLinks.map((link) => (
                <li key={link.name}>
                  <Link 
                    to={link.path} 
                    className={`hover:text-white transition ${location.pathname === link.path ? 'font-semibold text-white' : ''}`}
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className="flex items-center gap-4 md:gap-6 text-white">
          <Link to="/search" className="hover:text-gray-300 transition">
            <Search className="w-5 h-5 md:w-6 md:h-6" />
          </Link>
          
          {user ? (
            <>
              <div className="hidden md:block hover:text-gray-300 transition cursor-pointer">
                <Bell className="w-5 h-5 md:w-6 md:h-6" />
              </div>
              <div className="flex items-center gap-4 group relative">
                <Link to="/profile" className="flex items-center gap-2 cursor-pointer">
                  <div className="w-8 h-8 rounded bg-blue-600 flex items-center justify-center text-sm font-bold uppercase">
                    {user.name.charAt(0)}
                  </div>
                </Link>
                {/* Simple Dropdown for Logout */}
                <div className="hidden group-hover:block absolute top-8 right-0 bg-black border border-gray-700 p-2 rounded w-32 mt-2">
                    <button 
                        onClick={logout}
                        className="flex items-center gap-2 text-sm text-gray-300 hover:text-white w-full text-left"
                    >
                        <LogOut size={14} /> Sign Out
                    </button>
                </div>
              </div>
            </>
          ) : (
            <Link to="/login" className="bg-red-600 px-4 py-1.5 rounded text-sm font-semibold hover:bg-red-700 transition">
              Sign In
            </Link>
          )}

          <button 
            className="md:hidden text-white"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X /> : <Menu />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden bg-[#141414] absolute top-16 left-0 w-full p-4 border-t border-gray-800">
          <ul className="flex flex-col gap-4 text-sm text-gray-300 text-center">
            {user ? (
              <>
                 {navLinks.map((link) => (
                  <li key={link.name}>
                    <Link 
                      to={link.path} 
                      className="block py-2 hover:text-white"
                      onClick={() => setIsMobileMenuOpen(false)}
                    >
                      {link.name}
                    </Link>
                  </li>
                ))}
                <li>
                  <button 
                    onClick={() => { logout(); setIsMobileMenuOpen(false); }}
                    className="text-red-500 py-2"
                  >
                    Sign Out
                  </button>
                </li>
              </>
            ) : (
              <li>
                <Link 
                  to="/login" 
                  className="block py-2 hover:text-white"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  Sign In
                </Link>
              </li>
            )}
          </ul>
        </div>
      )}
    </nav>
  );
};

export default Navbar;