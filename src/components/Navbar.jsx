import { useState, useEffect, useCallback } from "react";
import { Link, NavLink } from "react-router-dom";

const NAV_ITEMS = {
  main: [
    { path: "/", label: "Home" },
    { path: "/tyres", label: "Shop Tires" },
    { path: "/services", label: "Services" },
    { path: "/book", label: "Book Appointment" },
  ],
  secondary: [
    { path: "/about", label: "About Us" },
    { path: "/contact", "label": "Contact Us" },
  ],
  utility: [
    { path: "/faq", label: "FAQ" },
    { path: "/cart", label: "Cart"}
  ],
};

const Navbar = () => {
  const [cartItemCount, setCartItemCount] = useState(0); 
  
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  const toggleMenu = useCallback(() => setIsOpen(prev => !prev), []);
  const closeMenu = useCallback(() => setIsOpen(false), []);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 10);
    const handleResize = () => {
      if (window.innerWidth >= 1024) closeMenu();
    };

    window.addEventListener("scroll", handleScroll);
    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleResize);
    };
  }, [closeMenu]);


  const getDesktopLinkClass = ({ isActive }) => 
    `relative text-sm font-medium tracking-wide py-7 transition-colors duration-200 mx-4 ${
      isActive 
        ? "text-amber-500 after:w-full after:bg-amber-500" 
        : "text-gray-300 hover:text-white hover:after:w-full after:bg-gray-500" 
    } after:absolute after:bottom-0 after:left-0 after:h-0.5 after:transition-all after:duration-300 after:w-0`;

  const getMobileLinkClass = ({ isActive }) => 
    `block px-4 py-3 rounded-lg text-lg font-semibold transition-all duration-200 ${
      isActive 
        ? "bg-amber-600 text-gray-900 shadow-md" 
        : "text-gray-200 hover:bg-gray-700 hover:text-white"
    }`;

  const navbarClass = `sticky top-0 z-50 transition-all duration-300 ${
    isScrolled 
      ? "bg-gray-800/95 backdrop-blur-sm shadow-xl border-b border-amber-800/50"
      : "bg-gray-900 shadow-xl border-b border-gray-700"
  }`;
  
  return (
    <nav className={navbarClass}>
      <div className="max-w-8xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-stretch h-20 lg:h-24">
          
          <Link
            to="/"
            className="flex items-center space-x-3 group flex-shrink-0"
            onClick={closeMenu}
            aria-label="Go to Home"
          >
<svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
  <circle cx="12" cy="12" r="9" strokeWidth="1.5"/>
  <circle cx="12" cy="12" r="6" strokeWidth="1.5"/>
  <circle cx="12" cy="12" r="2" fill="currentColor"/>
  <path strokeWidth="1.5" d="M12 3v2M12 19v2M3 12h2M19 12h2M5.64 5.64l1.41 1.41M16.95 16.95l1.41 1.41M5.64 18.36l1.41-1.41M16.95 7.05l1.41-1.41"/>
</svg>
            <div className="flex flex-col border-l pl-3 border-gray-600">
              <span className="text-white font-extrabold text-xl lg:text-2xl leading-tight transition-colors duration-300 group-hover:text-amber-400">
                ROLLING TIRES
              </span>
              <span className="text-amber-600 text-xs lg:text-sm font-medium tracking-widest uppercase leading-tight">
                PREMIUM SERVICE
              </span>
            </div>
          </Link>

          <div className="hidden xl:flex items-center space-x-1 flex-1 justify-center">
            {NAV_ITEMS.main.map((item) => (
              <NavLink 
                key={item.path} 
                to={item.path} 
                className={getDesktopLinkClass}
              >
                {item.label}
              </NavLink>
            ))}
          </div>
          
          <div className="hidden lg:flex items-center space-x-4 ml-6">
            <div className="hidden xl:flex items-center">
                {NAV_ITEMS.secondary.concat(NAV_ITEMS.utility).map((item) => (
                    <NavLink 
                        key={item.path} 
                        to={item.path} 
                        className={getDesktopLinkClass}
                    >
                        {item.label}
                    </NavLink>
                ))}
            </div>

            <NavLink
              to="/cart"
              className={({ isActive }) =>
                `px-5 py-2.5 rounded-full flex items-center space-x-2 transition-all duration-200 font-semibold text-sm border ${
                  isActive 
                    ? "bg-amber-600 border-amber-600 text-gray-900 shadow-lg" 
                    : "bg-transparent border-amber-600 text-amber-500 hover:bg-amber-600 hover:text-gray-900"
                }`
              }
            >
              <span className="text-lg leading-none">🛒</span>
              <span className="leading-none">Cart</span> 
              {cartItemCount > 0 && (
                <span className="px-2 py-0.5 bg-amber-600 text-gray-900 text-xs rounded-full ml-1 font-bold">{cartItemCount}</span>
              )}
            </NavLink>
          </div>

          <div className="flex lg:hidden items-center space-x-3">
            
            <NavLink
              to="/cart"
              className="p-3 rounded-xl text-gray-300 hover:bg-gray-800 transition-all duration-200 relative"
              onClick={closeMenu}
              aria-label={`View Cart with ${cartItemCount} items`}
            >
              <span className="text-2xl">🛒</span>
              {cartItemCount > 0 && (
                <div className="absolute -top-1 -right-1 bg-amber-600 text-gray-900 text-xs rounded-full h-5 w-5 flex items-center justify-center font-bold border-2 border-gray-900">
                  {cartItemCount}
                </div>
              )}
            </NavLink>

            <button
              onClick={toggleMenu}
              className="p-3 rounded-xl text-white hover:text-amber-400 hover:bg-gray-800 focus:outline-none focus:ring-4 focus:ring-amber-500 transition-all duration-200 border border-gray-700 hover:border-amber-500"
              aria-label="Toggle menu"
              aria-expanded={isOpen}
            >
              {isOpen ? (
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              ) : (
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              )}
            </button>
          </div>
        </div>

        <div 
          className={`lg:hidden transition-all duration-300 ease-in-out absolute top-20 left-0 w-full bg-gray-900 shadow-2xl ${
            isOpen 
              ? 'opacity-100 translate-y-0 visible' 
              : 'opacity-0 -translate-y-4 invisible'
          }`}
        >
          <div className="grid gap-4 p-6 border-t border-gray-800">
            
            <h3 className="text-sm font-black text-amber-500 uppercase tracking-widest pb-2 border-b border-gray-800">
              Navigation
            </h3>

            <div className="grid gap-3">
                {NAV_ITEMS.main.map((item) => (
                    <NavLink 
                        key={item.path} 
                        to={item.path} 
                        className={getMobileLinkClass} 
                        onClick={closeMenu}
                    >
                        {item.label}
                    </NavLink>
                ))}
            </div>

            <h3 className="text-sm font-black text-gray-500 uppercase tracking-widest pt-4 pb-2 border-t border-gray-800">
              Info & Support
            </h3>
            <div className="grid gap-3">
                {NAV_ITEMS.secondary.concat(NAV_ITEMS.utility).map((item) => (
                    <NavLink 
                        key={item.path} 
                        to={item.path} 
                        className={getMobileLinkClass} 
                        onClick={closeMenu}
                    >
                        {item.label}
                    </NavLink>
                ))}
            </div>
            
            <div className="bg-amber-800 rounded-lg p-4 text-center mt-4 border border-amber-600 shadow-md">
                <a 
                    href="tel:0800-TYRES-NOW" 
                    className="text-white font-extrabold text-lg block transition-colors hover:text-gray-900"
                >
                    CALL: 0800-TYRES-NOW
                </a>
            </div>

          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;