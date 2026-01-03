"use client";

import Header from "./Header";
import Sidebar from "./Sidebar";

export default function MainLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-black text-white">
      <Header />

      <div className="flex">
        {/* ✅ Sidebar ซ้าย (มีอันเดียวในทั้งเว็บ) */}
        <Sidebar />

        {/* ✅ Content ด้านขวา (เปลี่ยนตาม route) */}
        <main className="flex-1 p-8 flex justify-center items-center">
          {children}
        </main>
      </div>
    </div>
  );
}
