import React, { useState } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  const toggleSidebar = () => setIsOpen(!isOpen);

  const sidebarVariants = {
    hidden: { x: "-100%" },
    visible: { x: 0 },
  };

  const overlayVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 0.5 },
  };

  const links = [
    { to: "/", label: "Home" },
    { to: "/claim", label: "Lost Items" },
    { to: "/found", label: "Found Items" },
    { to: "/report", label: "Report Item" },
    { to: "/profile", label: "Profile" },
    { to: "/posts", label: "Posts" },
  ];

  return (
    <nav className="fixed w-full flex justify-between items-center py-4 px-6 md:px-10 shadow-sm bg-white z-50">
      {/* Logo */}
      <div className="flex items-center space-x-2">
        <span className="text-blue-600 font-bold text-xl">ELIF</span>
        <span className="text-gray-500 text-sm">Even Lost, | Found</span>
      </div>

      {/* Desktop Links */}
      <div className="hidden md:flex items-center space-x-6 text-gray-600 font-medium">
        {links.map((link) => (
          <Link key={link.to} to={link.to} className="hover:text-blue-600">
            {link.label}
          </Link>
        ))}
      </div>

      {/* Desktop Auth Buttons */}
      <div className="hidden md:flex items-center space-x-3">
        <Link
          to="/login"
          className="px-4 py-2 border border-blue-600 text-blue-600 rounded-lg hover:bg-blue-50"
        >
          Log in
        </Link>
        <Link
          to="/register"
          className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
        >
          Sign up
        </Link>
      </div>

      {/* Mobile Hamburger */}
      <button
        onClick={toggleSidebar}
        className="md:hidden flex items-center justify-center p-2 rounded-lg text-gray-600 hover:bg-gray-100 focus:outline-none"
      >
        {isOpen ? <X size={24} /> : <Menu size={24} />}
      </button>

      {/* Sidebar Overlay */}
      <AnimatePresence>
        {isOpen && (
          <>
            <motion.div
              className="fixed inset-0 bg-black z-40"
              variants={overlayVariants}
              initial="hidden"
              animate="visible"
              exit="hidden"
              onClick={toggleSidebar}
            />
            {/* Sidebar */}
            <motion.div
              className="fixed top-0 left-0 w-64 h-full bg-white shadow-lg z-50 flex flex-col py-6 px-4"
              variants={sidebarVariants}
              initial="hidden"
              animate="visible"
              exit="hidden"
              transition={{ type: "tween", duration: 0.3 }}
            >
              <div className="flex justify-between items-center mb-8">
                <span className="text-blue-600 font-bold text-xl">ELIF</span>
                <button onClick={toggleSidebar}>
                  <X size={24} />
                </button>
              </div>

              <div className="flex flex-col space-y-4">
                {links.map((link) => (
                  <Link
                    key={link.to}
                    to={link.to}
                    className="text-gray-700 hover:text-blue-600 font-medium"
                    onClick={() => setIsOpen(false)}
                  >
                    {link.label}
                  </Link>
                ))}
              </div>

              <div className="mt-auto flex flex-col space-y-3">
                <Link
                  to="/login"
                  className="px-4 py-2 border border-blue-600 text-blue-600 rounded-lg hover:bg-blue-50 text-center"
                  onClick={() => setIsOpen(false)}
                >
                  Log in
                </Link>
                <Link
                  to="/register"
                  className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 text-center"
                  onClick={() => setIsOpen(false)}
                >
                  Sign up
                </Link>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;