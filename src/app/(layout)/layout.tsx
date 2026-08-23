"use client";

import Footer from "../components/shared/Footer";
import Navbar from "../components/shared/Navbar";

const Layout = ({ children }: { children: React.ReactNode }) => {
  return (
    <div className="min-h-screen bg-[#F3DFD3] p-2 sm:p-4 md:p-6 lg:p-8 flex justify-center items-start">
      <div className="w-full max-w-[1240px] bg-[#F7F3EE] rounded-[24px] sm:rounded-[32px] md:rounded-[40px] shadow-sm flex flex-col overflow-hidden">
        <Navbar />
        <main className="flex-1 w-full px-4 sm:px-8 md:px-12 lg:px-16 py-6 md:py-10 space-y-20 sm:space-y-28 md:space-y-36">
          {children}
        </main>
        <Footer />
      </div>
    </div>
  );
};

export default Layout;