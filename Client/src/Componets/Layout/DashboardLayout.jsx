
import { useState } from "react";
import { Outlet } from "react-router-dom";

import Sidebar from "../Dashboard/Sidebar";
import Header from "../Dashboard/Header";

const DashboardLayout = () => {
  const [isOpen, setIsOpen] = useState(false);

  const handleMenuClick = () => {
    setIsOpen(!isOpen);
  };

  const handleClose = () => {
    setIsOpen(false);
  };

  return (
    <div className="min-h-screen bg-[#f7f8f6] md:flex">

      <Sidebar
        isOpen={isOpen}
        onClose={handleClose}
      />

      <div className="min-w-0 flex-1">
        <Header onMenuClick={handleMenuClick} />

        <main className="p-4 sm:p-5 md:p-6 lg:p-8">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default DashboardLayout;
