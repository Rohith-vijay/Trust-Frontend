import { NavLink, useLocation, Link } from "react-router-dom";
import { useState, useEffect } from "react";
import { useAuth } from "../hooks/useAuth";
import UserMenu from "./UserMenu";
import NotificationBell from "./NotificationBell";
import { Drawer, IconButton, Button } from "@mui/material";
import MenuIcon from "@mui/icons-material/Menu";
import CloseIcon from "@mui/icons-material/Close";
import LoginIcon from "@mui/icons-material/Login";
import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown";
import { motion, AnimatePresence } from "framer-motion";

function Navbar() {
  const location = useLocation();
  const { isAuthenticated, isAdmin, user } = useAuth();

  const getDashboardDetails = () => {
    if (!user) return null;
    switch (user.role) {
      case "ADMIN":
        return { path: "/admin", label: "Admin Panel" };
      case "VOLUNTEER":
        return { path: "/dashboard/volunteer", label: "Volunteer Portal" };
      case "APPLICANT":
        return { path: "/dashboard/applicant", label: "Applicant Portal" };
      default:
        return { path: "/dashboard", label: "Donor Portal" };
    }
  };
  const dashInfo = getDashboardDetails();

  // Public nav links available to everyone
  const publicLinks = [
    { path: "/", label: "Home" },
    { path: "/about", label: "About" },
    { path: "/donation", label: "Donate" },
    { path: "/events", label: "Events" },
    { path: "/vision", label: "Vision" },
    { path: "/history", label: "History" },
    { path: "/contact", label: "Contact" },
    { path: "/volunteer", label: "Volunteer" },
  ];

  // Extra transparency/media pages grouped in Explore dropdown
  const exploreLinks = [
    { path: "/reports", label: "Impact Reports" },
    { path: "/gallery", label: "Media Gallery" },
    { path: "/impact-showcase", label: "✦ Impact Showcase" },
    { path: "/faq", label: "FAQ" },
    { path: "/transparency", label: "Financial Transparency" },
  ];

  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Check if any explore link is active to highlight parent Explore tab
  const isExploreActive = exploreLinks.some((link) => location.pathname === link.path);

  // Responsive nav text/bg colors
  const navBgClass = scrolled
    ? "bg-white/95 backdrop-blur-md shadow-sm py-2 border-b border-gray-100/80"
    : "bg-warmBg/85 backdrop-blur-sm py-4";

  const linkBase = "text-gray-700 hover:text-primary hover:bg-gray-50/50";
  const linkActive = "text-primary bg-primary/5 font-semibold";

  return (
    <>
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        className={`fixed top-0 w-full z-50 transition-all duration-300 ${navBgClass}`}
      >
        <div className="max-w-7xl mx-auto px-3 sm:px-6 flex justify-between items-center">
          {/* Logo — Desktop-first */}
          <NavLink to="/" className="flex items-center space-x-2 sm:space-x-3 group flex-shrink-0">
            <motion.img
              whileHover={{ rotate: 180 }}
              transition={{ duration: 0.6 }}
              src="/logo.png"
              alt="K.V.G. Shanmuka Sai Charitable Trust logo"
              className="w-8 h-8 sm:w-10 sm:h-10 rounded-full shadow-md flex-shrink-0"
            />
            {/* ≥640px (sm): full brand name — fits on all tablets and desktops */}
            <span className="hidden sm:inline text-xl font-bold tracking-tight transition-colors text-primary group-hover:text-amber-700 whitespace-nowrap">
              KVGS Sai Charitable Trust
            </span>
            {/* 390–639px: shorter version for large phones */}
            <span className="hidden min-[390px]:inline sm:hidden text-lg font-bold tracking-tight transition-colors text-primary group-hover:text-amber-700 whitespace-nowrap">
              KVGS Sai Trust
            </span>
            {/* 360–389px: compact version */}
            <span className="hidden min-[360px]:inline min-[390px]:hidden text-base font-bold tracking-tight transition-colors text-primary group-hover:text-amber-700 whitespace-nowrap">
              KVGS Trust
            </span>
            {/* <360px: abbreviation only */}
            <span className="inline min-[360px]:hidden text-base font-bold tracking-tight transition-colors text-primary group-hover:text-amber-700 whitespace-nowrap">
              KVGS
            </span>
          </NavLink>

          {/* Desktop Menu */}
          <div className="hidden xl:flex items-center text-[15px] font-medium whitespace-nowrap">
            {publicLinks.map((link) => (
              <NavLink
                key={link.path}
                to={link.path}
                className={({ isActive }) =>
                  `relative px-2.5 py-2 rounded-full transition-all duration-300 group ` +
                  (isActive ? linkActive : linkBase)
                }
              >
                {({ isActive }) => (
                  <>
                    <span className="relative z-10">{link.label}</span>
                    {isActive && (
                      <motion.span
                        layoutId="nav-pill"
                        className="absolute inset-0 rounded-full z-0 bg-primary/10"
                        transition={{ type: "spring", stiffness: 300, damping: 30 }}
                      />
                    )}
                  </>
                )}
              </NavLink>
            ))}

            {isAuthenticated && dashInfo && (
              <NavLink
                to={dashInfo.path}
                className={({ isActive }) =>
                  `relative px-2.5 py-2 rounded-full transition-all duration-300 group font-bold text-amber-700 hover:text-primary hover:bg-gray-50/50 ` +
                  (isActive ? linkActive : "")
                }
              >
                {({ isActive }) => (
                  <>
                    <span className="relative z-10">{dashInfo.label}</span>
                    {isActive && (
                      <motion.span
                        layoutId="nav-pill"
                        className="absolute inset-0 rounded-full z-0 bg-primary/10"
                        transition={{ type: "spring", stiffness: 300, damping: 30 }}
                      />
                    )}
                  </>
                )}
              </NavLink>
            )}

            {/* Dropdown explore link */}
            <div
              className="relative"
              onMouseEnter={() => setIsDropdownOpen(true)}
              onMouseLeave={() => setIsDropdownOpen(false)}
            >
              <button
                className={`relative px-2.5 py-2 rounded-full transition-all duration-300 flex items-center gap-1 ${
                  isExploreActive ? linkActive : linkBase
                }`}
              >
                <span className="relative z-10">Explore</span>
                <KeyboardArrowDownIcon
                  className={`transition-transform duration-300 ${
                    isDropdownOpen ? "rotate-180" : ""
                  }`}
                  sx={{ fontSize: "1.1rem" }}
                />
                {isExploreActive && !isDropdownOpen && (
                  <motion.span
                    layoutId="nav-pill"
                    className="absolute inset-0 rounded-full z-0 bg-primary/10"
                    transition={{ type: "spring", stiffness: 300, damping: 30 }}
                  />
                )}
              </button>

              <AnimatePresence>
                {isDropdownOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 15 }}
                    transition={{ duration: 0.2, ease: [0.4, 0, 0.2, 1] }}
                    className="absolute right-0 top-full mt-1 w-60 rounded-2xl shadow-xl overflow-hidden z-50 py-2 border bg-white border-gray-150"
                  >
                    {exploreLinks.map((link) => (
                      <NavLink
                        key={link.path}
                        to={link.path}
                        className={({ isActive }) =>
                          `block px-5 py-3 text-sm font-semibold transition-all duration-200 ` +
                          (isActive
                            ? "text-primary bg-primary/5"
                            : "text-gray-600 hover:text-primary hover:bg-gray-50")
                        }
                      >
                        {link.label}
                      </NavLink>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Auth area */}
            <div className="ml-2 pl-3 flex items-center gap-2 border-l border-gray-200">
              {isAuthenticated ? (
                <>
                  <NotificationBell />
                  <UserMenu />
                </>
              ) : (
                <Button
                  component={Link}
                  to="/login"
                  variant="contained"
                  color="primary"
                  disableElevation
                  startIcon={<LoginIcon />}
                  sx={{
                    borderRadius: "50px",
                    textTransform: "none",
                    fontWeight: 600,
                    px: 3,
                    py: 1,
                    fontSize: "1rem",
                  }}
                >
                  Login
                </Button>
              )}
            </div>
          </div>

          {/* Mobile: Auth + Hamburger */}
          <div className="flex xl:hidden items-center gap-1 sm:gap-2">
            {isAuthenticated && <NotificationBell />}
            {isAuthenticated ? (
              <UserMenu />
            ) : (
              <Button
                component={Link}
                to="/login"
                variant="contained"
                color="primary"
                disableElevation
                size="small"
                sx={{ borderRadius: "50px", textTransform: "none", fontWeight: 600 }}
              >
                Login
              </Button>
            )}
            <IconButton
              color="inherit"
              onClick={() => setIsOpen(true)}
              aria-label="Toggle navigation menu"
            >
              <MenuIcon />
            </IconButton>
          </div>
        </div>
      </motion.nav>

      {/* Mobile Drawer via MUI */}
      <Drawer
        anchor="right"
        open={isOpen}
        onClose={() => setIsOpen(false)}
        slotProps={{ paper: {
          sx: {
            width: 280,
            p: 3,
            display: "flex",
            flexDirection: "column",
            bgcolor: "background.paper",
            color: "text.primary",
          },
        } }}
      >
        <div className="flex justify-between items-center mb-8">
          <span className="text-xl font-bold text-primary">
            Menu
          </span>
          <IconButton onClick={() => setIsOpen(false)}>
            <CloseIcon />
          </IconButton>
        </div>

        <div className="flex flex-col space-y-1 overflow-y-auto">
          {publicLinks.map((link) => (
            <NavLink
              key={link.path}
              to={link.path}
              className={({ isActive }) =>
                `px-4 py-2.5 rounded-xl transition-all font-medium text-base ` +
                (isActive
                  ? "bg-primary/10 text-primary font-semibold"
                  : "text-gray-700 hover:bg-gray-50 hover:text-primary")
              }
              onClick={() => setIsOpen(false)}
            >
              {link.label}
            </NavLink>
          ))}

          {/* Section Divider for Explore links */}
          <div className="border-t my-2 pt-2 border-gray-100">
            <span className="px-4 text-xs font-bold uppercase tracking-wider text-gray-400">
              Transparency & Media
            </span>
          </div>

          {exploreLinks.map((link) => (
            <NavLink
              key={link.path}
              to={link.path}
              className={({ isActive }) =>
                `px-4 py-2.5 rounded-xl transition-all font-medium text-base ` +
                (isActive
                  ? "bg-primary/10 text-primary font-semibold"
                  : "text-gray-700 hover:bg-gray-50 hover:text-primary")
              }
              onClick={() => setIsOpen(false)}
            >
              {link.label}
            </NavLink>
          ))}

          {isAuthenticated && dashInfo && (
            <NavLink
              to={dashInfo.path}
              className={({ isActive }) =>
                `px-4 py-2.5 rounded-xl transition-all font-semibold text-base mt-4 bg-amber-500/10 text-amber-900 ` +
                (isActive
                  ? "bg-primary/20 text-primary font-bold"
                  : "")
              }
              onClick={() => setIsOpen(false)}
            >
              {dashInfo.label}
            </NavLink>
          )}
        </div>
      </Drawer>
    </>
  );
}

export default Navbar;
