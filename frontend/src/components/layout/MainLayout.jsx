import { motion } from "framer-motion";
import { Outlet } from "react-router-dom";
import CartDrawer from "./CartDrawer.jsx";
import Footer from "./Footer.jsx";
import Navbar from "./Navbar.jsx";

function MainLayout() {
  return (
    <div className="app-shell">
      <Navbar />
      <CartDrawer />
      <motion.main
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, ease: "easeOut" }}
        className="pb-16 pt-6 sm:pt-8"
      >
        <Outlet />
      </motion.main>
      <Footer />
    </div>
  );
}

export default MainLayout;
