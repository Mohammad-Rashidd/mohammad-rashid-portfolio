import { Outlet } from "react-router";
import Navbar from "../navigation/Navbar";
import Footer from "../../sections/Footer/Footer";
function SiteLayout() {
  return (
    <div className="min-h-screen text-[var(--color-text)] transition-colors duration-300">
      <Navbar />

      <main>
        <Outlet />
      </main>

      <Footer />
    </div>
  );
}

export default SiteLayout;
