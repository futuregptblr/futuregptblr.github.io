import { useState, useEffect } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { Menu, X } from "lucide-react";
import "./Header.css";

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isCompanyAuthenticated, setIsCompanyAuthenticated] = useState(false);
  const [showLoginMenu, setShowLoginMenu] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const checkAuth = () => {
      setIsAuthenticated(!!localStorage.getItem("token"));
      setIsCompanyAuthenticated(!!localStorage.getItem("companyToken"));
    };

    checkAuth();

    // Listen for storage changes from other tabs
    window.addEventListener("storage", checkAuth);
    // Listen for custom event from same tab
    window.addEventListener("auth-change", checkAuth);

    return () => {
      window.removeEventListener("storage", checkAuth);
      window.removeEventListener("auth-change", checkAuth);
    };
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    window.dispatchEvent(new Event("auth-change"));
    navigate("/");
  };

  const handleCompanyLogout = () => {
    localStorage.removeItem("companyToken");
    localStorage.removeItem("company");
    window.dispatchEvent(new Event("auth-change"));
    navigate("/");
  };
  return (
    <header className="fixed w-full border-b z-50 site-header">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <Link to="/" className="flex items-center">
            {/* <Brain className="h-8 w-8 text-yellow-400" /> */}
            <img
              src="/icons/fg.png"
              alt="FutureGPT"
              className="w-32 h-32 mx-auto"
              height="80px"
              width="80px"
            />
            {/* <span className="ml-2 text-xl font-bold text-blue-600">
              FutureGPT
            </span> */}
          </Link>

          <nav className="hidden md:flex space-x-8">
            <NavLink
              to="/about"
              className="site-header__nav-link"
            >
              About
            </NavLink>
            <NavLink
              to="/chapters"
              className="site-header__nav-link"
            >
              Chapters
            </NavLink>
            <NavLink
              to="/events"
              className="site-header__nav-link"
            >
              Events
            </NavLink>
            <NavLink
              to="/team"
              className="site-header__nav-link"
            >
              Team
            </NavLink>
          </nav>

          <div className="hidden md:flex items-center space-x-3">
            {isCompanyAuthenticated ? (
              <>
                <Link
                  to="/company-dashboard"
                  className="px-4 py-2 rounded-full font-medium site-header__action"
                >
                  Company Dashboard
                </Link>
                <button
                  onClick={handleCompanyLogout}
                  className="px-4 py-2 rounded-full font-medium site-header__logout"
                >
                  Logout
                </button>
              </>
            ) : isAuthenticated ? (
              <>
                <Link
                  to="/dashboard"
                  className="px-4 py-2 rounded-full font-medium site-header__action"
                >
                  Dashboard
                </Link>
                <button
                  onClick={handleLogout}
                  className="px-4 py-2 rounded-full font-medium site-header__logout"
                >
                  Logout
                </button>
              </>
            ) : (
              <div className="relative">
                <button
                  onClick={() => setShowLoginMenu((v) => !v)}
                  className="px-4 py-2 rounded-full font-medium site-header__action"
                >
                  Login
                </button>
                {showLoginMenu && (
                  <div className="absolute right-0 mt-2 w-80 rounded-xl p-3 z-50 site-header__login-dropdown">
                    <div className="space-y-2">
                      <div>
                        <button
                          onClick={() => { setShowLoginMenu(false); navigate('/login'); }}
                          className="w-full text-left px-3 py-2 rounded-lg font-medium site-header__menu-item"
                        >
                          Personal Login
                        </button>
                        <div className="px-3 pb-2 text-xs site-header__signup-note">
                          No account?{" "}<Link to="/signup" className="font-medium site-header__register">Register now</Link>
                        </div>
                      </div>
                      <div className="border-t site-header__separator" />
                      <div>
                        <button
                          onClick={() => { setShowLoginMenu(false); navigate('/company-login'); }}
                          className="w-full text-left px-3 py-2 rounded-lg font-medium site-header__menu-item"
                        >
                          Company Login
                        </button>
                        <div className="px-3 pb-2 text-xs site-header__signup-note">
                          No account?{" "}<Link to="/company-signup" className="font-medium site-header__register">Register now</Link>
                        </div>
                      </div>
                      <div className="border-t site-header__separator" />
                      <div className="px-3 py-2">
                        <div className="flex items-center justify-between">
                          <span className="font-medium site-header__menu-text">Mentor Login</span>
                          <span className="text-[10px] px-2 py-0.5 rounded-full site-header__mentor-badge">Coming soon</span>
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>

          <button
            className="md:hidden site-header__menu-toggle"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? (
              <X className="h-6 w-6" />
            ) : (
              <Menu className="h-6 w-6" />
            )}
          </button>
        </div>

        {/* Mobile menu */}
        {isMenuOpen && (
          <div className="md:hidden py-4 site-header__mobile-menu">
            <div className="flex flex-col space-y-4">
              <NavLink
                to="/about"
                className="site-header__mobile-link"
                onClick={() => setIsMenuOpen(false)}
              >
                About
              </NavLink>
              <NavLink
                to="/chapters"
                className="site-header__mobile-link"
                onClick={() => setIsMenuOpen(false)}
              >
                Chapters
              </NavLink>
              <NavLink
                to="/team"
                className="site-header__mobile-link"
                onClick={() => setIsMenuOpen(false)}
              >
                Team
              </NavLink>
              <NavLink
                to="/events"
                className="site-header__mobile-link"
                onClick={() => setIsMenuOpen(false)}
              >
                Past Events
              </NavLink>
              {isCompanyAuthenticated ? (
                <>
                  <Link
                    to="/company-dashboard"
                    className="px-4 py-2 rounded-full font-medium inline-block text-center site-header__action"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    Company Dashboard
                  </Link>
                  <button
                    onClick={() => {
                      handleCompanyLogout();
                      setIsMenuOpen(false);
                    }}
                    className="px-4 py-2 rounded-full font-medium text-center site-header__logout"
                  >
                    Logout
                  </button>
                </>
              ) : isAuthenticated ? (
                <>
                  <Link
                    to="/dashboard"
                    className="px-4 py-2 rounded-full font-medium inline-block text-center site-header__action"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    Dashboard
                  </Link>
                  <button
                    onClick={() => {
                      handleLogout();
                      setIsMenuOpen(false);
                    }}
                    className="px-4 py-2 rounded-full font-medium text-center site-header__logout"
                  >
                    Logout
                  </button>
                </>
              ) : (
                <div className="space-y-2">
                  <button
                    className="px-4 py-2 rounded-full font-medium site-header__action"
                    onClick={() => setShowLoginMenu((v) => !v)}
                  >
                    Login
                  </button>
                  {showLoginMenu && (
                    <div className="space-y-3 p-3 rounded-xl site-header__login-dropdown site-header__login-dropdown--mobile">
                      <div>
                        <button
                          onClick={() => { setIsMenuOpen(false); setShowLoginMenu(false); navigate('/login'); }}
                          className="w-full text-left px-3 py-2 rounded-lg font-medium site-header__menu-item"
                        >
                          Personal Login
                        </button>
                        <div className="px-3 pb-2 text-xs text-left site-header__signup-note">
                          No account?{" "}<Link to="/signup" className="font-medium site-header__register">Register now</Link>
                        </div>
                      </div>
                      <div className="border-t site-header__separator" />
                      <div>
                        <button
                          onClick={() => { setIsMenuOpen(false); setShowLoginMenu(false); navigate('/company-login'); }}
                          className="w-full text-left px-3 py-2 rounded-lg font-medium site-header__menu-item"
                        >
                          Company Login
                        </button>
                        <div className="px-3 pb-2 text-xs text-left site-header__signup-note">
                          No account?{" "}<Link to="/company-signup" className="font-medium site-header__register">Register now</Link>
                        </div>
                      </div>
                      <div className="border-t site-header__separator" />
                      <div className="px-3 py-2">
                        <div className="flex items-center justify-between">
                          <span className="font-medium site-header__menu-text">Mentor Login</span>
                          <span className="text-[10px] px-2 py-0.5 rounded-full site-header__mentor-badge">Coming soon</span>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
