import { Outlet } from "react-router";

import Navbar from "../navigation/Navbar";

function SiteLayout() {
  return (
    <div className="min-h-screen bg-[var(--color-bg)] text-[var(--color-text)] transition-colors duration-300">
      <Navbar />

      <main>
        <Outlet />
      </main>
    </div>
  );
}

export default SiteLayout;
