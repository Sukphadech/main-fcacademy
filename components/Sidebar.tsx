"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useRole } from "@/context/RoleContext";

export default function Sidebar() {
  const router = useRouter();
  const { role, loginAdmin, logout } = useRole();

  const handleAdminLogin = () => {
    const password = prompt("Enter admin password:");
    if (!password) return;

    const success = loginAdmin(password);
    if (!success) {
      alert("❌ Wrong password");
      return;
    }

    router.push("/admin");
  };

  const handleLogout = () => {
    logout();
    router.replace("/");
  };

  return (
    <aside className="w-64 bg-gray-900 text-white p-4">
      {/* เมนู */}
      <nav className="space-y-3">
  {/* Home ยังเป็น internal route */}
  <Link href="/" className="block px-3 py-2 rounded hover:bg-gray-700">
    Home
  </Link>

  {/* Projects → Beyond */}
  <a
    href="https://beyond25-registration.netlify.app/"
    target="_blank"
    rel="noopener noreferrer"
    className="block px-3 py-2 rounded hover:bg-gray-700"
  >
    ลงทะเบียน Beyond25
  </a>

  {/* About → Artistry */}
  <a
    href="https://artistry-registration2026.netlify.app/"
    target="_blank"
    rel="noopener noreferrer"
    className="block px-3 py-2 rounded hover:bg-gray-700"
  >
    ลงทะเบียน Artistry2026
  </a>
</nav>


      {/* ปุ่ม action (ตำแหน่งเดียวกันเสมอ) */}
      <div className="mt-6">
        {role === "admin" ? (
          <button
            onClick={handleLogout}
            className="w-full rounded bg-red-600 py-2 text-sm hover:bg-red-500"
          >
            Logout
          </button>
        ) : (
          <button
            onClick={handleAdminLogin}
            className="w-full rounded bg-blue-600 py-2 text-sm hover:bg-blue-500"
          >
            Login as Admin
          </button>
        )}
      </div>
    </aside>
  );
}
